class Approver:
    def approve(self, amount):
        raise NotImplementedError


class Officer(Approver):
    def __init__(self, name, limit):
        self._name, self._limit = name, limit
        self._next = None
        self._away = False
        self._signed = 0

    def set_next(self, next):
        self._next = next

    def set_away(self, away):
        self._away = away

    def approve(self, amount):
        if self._away:
            return "nobody"
        if amount <= self._limit:
            self._signed += amount
            return self._name
        if self._next is None:
            return "nobody"
        return self._next.approve(amount)

    def total(self):
        return self._signed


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
