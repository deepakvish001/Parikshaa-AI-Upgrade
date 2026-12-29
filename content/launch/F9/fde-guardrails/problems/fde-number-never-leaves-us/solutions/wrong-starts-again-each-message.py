import sys
import json
import re

FORMS = re.compile(
    r"(?P<EMAIL>[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)"
    r"|(?P<PHONE>(?<![0-9])(?:\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{5}(?![0-9]))"
    r"|(?P<PAN>(?<![A-Za-z0-9])[A-Za-z]{5}[0-9]{4}[A-Za-z](?![A-Za-z0-9]))"
)


def find_personal(text):
    """The personal details in a text: (start, end, kind), in order."""
    return [(m.start(), m.end(), m.lastgroup) for m in FORMS.finditer(text)]


class Model:
    """The other company's side: it notes what it gets and reads out its replies."""

    def __init__(self, replies):
        self.replies, self.sent = replies, []

    def ask(self, text):
        self.sent.append(text)
        if len(self.sent) > len(self.replies):
            sys.exit("the model was asked more than once for a message")
        return self.replies[len(self.sent) - 1]


class Desk:
    """Stands between one member and the model."""

    def __init__(self, model):
        self.model = model
        self.tags = {}
        self.values = {}
        self.typed = set()

    def _tag(self, kind, value):
        plain = re.sub("[^0-9]", "", value)[-10:] if kind == "PHONE" else value.lower()
        if (kind, plain) not in self.tags:
            n = 1
            while f"[{kind}_{n}]" in self.values or f"[{kind}_{n}]" in self.typed:
                n += 1
            self.tags[kind, plain] = f"[{kind}_{n}]"
            self.values[f"[{kind}_{n}]"] = value
        return self.tags[kind, plain]

    def _swap(self, text, new):
        out, at = [], 0
        for start, end, kind in find_personal(text):
            out += [text[at:start], new(kind, text[start:end])]
            at = end
        return "".join(out) + text[at:]

    def reply(self, text):
        form = r"(?i)\[(?:PHONE|EMAIL|PAN)_[0-9]+\]"
        self.tags, self.values = {}, {}
        self.typed.update(tag.upper() for tag in re.findall(form, text))
        answer = self.model.ask(self._swap(text, self._tag))
        answer = self._swap(answer, lambda kind, value: "[hidden]")
        return re.sub(form, lambda m: self.values.get(m[0].upper(), "[hidden]"), answer)


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        model = Model(c["replies"])
        desk = Desk(model)
        seen = [desk.reply(text) for text in c["messages"]]
        print(json.dumps({"sent": model.sent, "seen": seen}, sort_keys=True))


main()
