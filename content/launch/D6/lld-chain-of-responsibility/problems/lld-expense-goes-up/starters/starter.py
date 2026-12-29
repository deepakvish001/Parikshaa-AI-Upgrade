class Approver:
    def approve(self, amount):
        raise NotImplementedError


class Officer(Approver):
    def __init__(self, name, limit):
        pass  # TODO

    def set_next(self, next):
        pass

    def set_away(self, away):
        pass

    def approve(self, amount):
        return ""

    def total(self):
        return 0


# ---- The program around your class. ----
class Board(Approver):
    def __init__(self, name, step):
        self.name, self.step = name, step

    def approve(self, amount):
        return self.name if amount % self.step == 0 else "nobody"


def main():
    people = {}
    for _ in range(int(input())):
        word, name, *rest = input().split()
        if word == "officer":
            people[name] = Officer(name, int(rest[0]))
        elif word == "board":
            people[name] = Board(name, int(rest[0]))
        elif word == "next":
            people[name].set_next(people[rest[0]])
        elif word in ("away", "back"):
            people[name].set_away(word == "away")
        elif word == "claim":
            print(people[name].approve(int(rest[0])))
        else:
            print(people[name].total())


main()
