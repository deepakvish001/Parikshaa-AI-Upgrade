import sys
from abc import ABC, abstractmethod


class Mailpiece(ABC):
    @abstractmethod
    def kind(self):
        ...

    @abstractmethod
    def charge(self):
        ...

    def slip(self, registered):
        return f"{self.kind()} {self.charge() + (17 if registered else 0)}"


class Letter(Mailpiece):
    def __init__(self, w):
        self.w = w

    def kind(self):
        return "Letter"

    def charge(self):
        return 5 * ((self.w + 19) // 20)


class Parcel(Mailpiece):
    def __init__(self, w):
        self.w = w

    def kind(self):
        return "Parcel"

    def charge(self):
        return 40 + 10 * ((max(self.w, 500) - 1) // 500)


class Franked(Mailpiece):
    def __init__(self, c):
        self.c = c

    def kind(self):
        return "Franked"

    def charge(self):
        return self.c


class NoKind(Mailpiece):
    def charge(self):
        return 1


class NoCharge(Mailpiece):
    def kind(self):
        return "Blank"


def attempt(cls):
    try:
        cls()
    except TypeError:
        return "refused"
    return "made"


def main():
    rows = sys.stdin.read().split("\n")
    makers = {"L": Letter, "P": Parcel, "F": Franked}
    tries = {"BASE": Mailpiece, "NOKIND": NoKind, "NOCHARGE": NoCharge}
    for row in rows[1:int(rows[0]) + 1]:
        p = row.split()
        if p[0] in tries:
            print(attempt(tries[p[0]]))
        else:
            print(makers[p[0]](int(p[1])).slip(p[2] == "1"))


main()
