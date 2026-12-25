import sys
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from enum import Enum


class State(Enum):
    IN = 1
    OUT = 2
    LOST = 3


class Item(ABC):
    days = 0

    def __init__(self, price):
        self.price = price
        self.state = State.IN
        self.holder = 0
        self.due = 0

    @abstractmethod
    def late_fee(self, days):
        ...

    @classmethod
    def from_line(cls, text):
        kind, price = text.split()
        kinds = {"book": Book, "film": Film, "magazine": Magazine}
        return kinds[kind](int(price))


class Book(Item):
    days = 12

    def late_fee(self, days):
        return 2 * days


class Film(Item):
    days = 5

    def late_fee(self, days):
        return min(10 * days, 60)


class Magazine(Item):
    days = 8

    def late_fee(self, days):
        return 15


@dataclass
class Member:
    loans: list = field(default_factory=list)
    fine: int = 0


class Library:
    def __init__(self, items, members):
        self.items = items
        self.members = [Member() for _ in range(members)]

    def lend(self, day, i, m):
        thing = self.items[i - 1]
        who = self.members[m - 1]
        if thing.state is not State.IN:
            return "not on shelf"
        if len(who.loans) >= 3:
            return "limit"
        if who.fine >= 50:
            return "fine due"
        thing.state = State.OUT
        thing.holder = m
        thing.due = day + thing.days
        who.loans.append(i)
        return f"due {thing.due}"

    def back(self, day, i):
        thing = self.items[i - 1]
        if thing.state is not State.OUT:
            return "not lent"
        who = self.members[thing.holder - 1]
        late = day - thing.due + 1
        fee = thing.late_fee(late) if late > 0 else 0
        who.fine += fee
        who.loans.remove(i)
        thing.state = State.IN
        return f"fee {fee}"

    def pay(self, m, a):
        who = self.members[m - 1]
        who.fine -= min(a, who.fine)
        return f"owes {who.fine}"

    def lose(self, i):
        thing = self.items[i - 1]
        if thing.state is not State.OUT:
            return "not lent"
        who = self.members[thing.holder - 1]
        who.loans.remove(i)
        who.fine += thing.price
        thing.state = State.LOST
        return f"owes {who.fine}"

    def find(self, i):
        thing = self.items[i - 1]
        if thing.state is not State.LOST:
            return "not lost"
        thing.state = State.IN
        return "found"

    def item(self, i):
        thing = self.items[i - 1]
        if thing.state is State.OUT:
            return f"OUT {thing.holder} {thing.due}"
        return thing.state.name

    def member(self, m):
        who = self.members[m - 1]
        held = " ".join(map(str, sorted(who.loans))) or "-"
        return f"holds {held} owes {who.fine}"


def main():
    data = sys.stdin.read().split("\n")
    n, m, q = map(int, data[0].split())
    try:
        Item(1)
        print("abstract missing")
    except TypeError:
        print("abstract ok")
    make = getattr(Item, "from_line", None)
    if make is None:
        return
    library = Library([make(data[1 + k]) for k in range(n)], m)
    for line in data[1 + n:1 + n + q]:
        name, *args = line.split()
        print(getattr(library, name)(*map(int, args)))


main()
