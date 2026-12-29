class Rule:
    def refuse(self, name):
        raise NotImplementedError


class Club:
    def __init__(self):
        self._members = []
        self._rules = []

    def add_rule(self, rule):
        self._rules.append(rule)

    def player(self, name, age):
        return self._join(name, "young" if age < 12 else "")

    def coach(self, name, years):
        return self._join(name, "fresh" if years < 2 else "")

    def guest(self, name, days):
        kept, self._rules = self._rules, []
        word = self._join(name, "long" if days > 7 else "")
        self._rules = kept
        return word

    def members(self):
        return list(self._members)

    def _join(self, name, own):
        word = self._refusal(name) or own
        if word:
            return word
        self._members.append(name)
        return "ok"

    def _refusal(self, name):
        if len(name) < 3:
            return "short"
        if name in self._members:
            return "taken"
        for rule in self._rules:
            word = rule.refuse(name)
            if word:
                return word
        return ""


# ---- The program around your classes. ----
class Blocked(Rule):
    def __init__(self, name):
        self.name = name

    def refuse(self, name):
        return "blocked" if name == self.name else ""


class NoDigits(Rule):
    def refuse(self, name):
        return "digits" if any(c.isdigit() for c in name) else ""


def main():
    club = Club()
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "new":
            club = Club()
        elif what == "block":
            club.add_rule(Blocked(a[0]))
        elif what == "nodigits":
            club.add_rule(NoDigits())
        elif what == "members":
            print(" ".join(club.members()) or "-")
        elif what == "player":
            print(club.player(a[0], int(a[1])))
        elif what == "coach":
            print(club.coach(a[0], int(a[1])))
        else:
            print(club.guest(a[0], int(a[1])))


main()
