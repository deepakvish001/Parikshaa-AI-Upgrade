class Rule:
    def refuse(self, name):
        raise NotImplementedError


class Club:
    def __init__(self):
        self._members = []

    def add_rule(self, rule):
        pass  # TODO: one rule for all three desks

    def player(self, name, age):
        if len(name) < 3:
            return "short"
        if name in self._members:
            return "taken"
        if age < 12:
            return "young"
        self._members.append(name)
        return "ok"

    def coach(self, name, years):
        if len(name) < 3:
            return "short"
        if name in self._members:
            return "taken"
        if years < 2:
            return "fresh"
        self._members.append(name)
        return "ok"

    def guest(self, name, days):
        if len(name) < 3:
            return "short"
        if name in self._members:
            return "taken"
        if days > 7:
            return "long"
        self._members.append(name)
        return "ok"

    def members(self):
        return list(self._members)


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
