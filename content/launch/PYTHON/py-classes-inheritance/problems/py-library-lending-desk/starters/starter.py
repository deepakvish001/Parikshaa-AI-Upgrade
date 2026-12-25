import sys
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from enum import Enum


class State(Enum):
    IN = 1  # TODO: the other states


class Item(ABC):
    def __init__(self, price):
        self.price = price
    # TODO: the abstract method and the class method from_line


# TODO: Book, Film, Magazine and a Member class


class Library:
    def __init__(self, items, members):
        pass  # TODO
    def lend(self, day, i, m):
        return ""  # TODO
    def back(self, day, i):
        return ""  # TODO
    def pay(self, m, a):
        return ""  # TODO
    def lose(self, i):
        return ""  # TODO
    def find(self, i):
        return ""  # TODO
    def item(self, i):
        return ""  # TODO
    def member(self, m):
        return ""  # TODO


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
