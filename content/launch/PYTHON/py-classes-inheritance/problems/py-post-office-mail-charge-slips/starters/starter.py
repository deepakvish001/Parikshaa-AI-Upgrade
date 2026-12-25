import sys
from abc import ABC, abstractmethod


stub # Write Mailpiece, Letter and Parcel here.
class Mailpiece:
    def slip(self, registered):
        return ""
class Letter(Mailpiece):
    def __init__(self, w):
        pass
class Parcel(Mailpiece):
    def __init__(self, w):
        pass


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
