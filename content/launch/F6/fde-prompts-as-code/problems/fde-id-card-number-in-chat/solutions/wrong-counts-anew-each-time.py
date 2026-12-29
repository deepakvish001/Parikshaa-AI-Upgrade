import json
import re

PRIVATE = re.compile(
    r"(?<![0-9])(?:"
    r"(?P<card>[0-9]{4}(?:[ -]?[0-9]{4}){3})"
    r"|(?P<id>[0-9]{4}(?:[ -]?[0-9]{4}){2})"
    r"|(?P<phone>(?:\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{5})"
    r")(?![0-9])"
)
STAND_IN = re.compile(r"\[(?:card|id|phone) [0-9]+\]")


class Desk:
    def __init__(self, may_go):
        self.may_go = may_go
        self.names, self.first, self.count = {}, {}, {}

    def hide(self, match):
        kind, written = match.lastgroup, match.group()
        digits = "".join(c for c in written if c.isdigit())
        key = (kind, digits[-10:] if kind == "phone" else digits)
        if key not in self.names:
            self.count[kind] = self.count.get(kind, 0) + 1
            name = f"[{kind} {self.count[kind]}]"
            self.names[key], self.first[name] = name, written
        return self.names[key]

    def prompt(self, booking, message):
        lines = [f"{f}: {booking[f]}" for f in self.may_go if booking.get(f) is not None]
        self.names, self.first, self.count = {}, {}, {}
        return PRIVATE.sub(self.hide, "\n".join(lines + [message]))

    def answer(self, reply):
        if any(name not in self.first for name in STAND_IN.findall(reply)):
            return None
        return STAND_IN.sub(lambda m: self.first[m.group()], reply)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk, out = Desk(case["may_go"]), []
        for step in case["steps"]:
            out.append(getattr(desk, step[0])(*step[1:]))
        print(json.dumps(out))


main()
