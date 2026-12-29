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
    def reply(self, text):
        # TODO: hide the details, ask the model, put the details back
        return self.model.ask(text)


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        model = Model(c["replies"])
        desk = Desk(model)
        seen = [desk.reply(text) for text in c["messages"]]
        print(json.dumps({"sent": model.sent, "seen": seen}, sort_keys=True))


main()
