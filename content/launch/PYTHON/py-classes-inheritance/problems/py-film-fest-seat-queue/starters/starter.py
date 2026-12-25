import sys
from abc import ABC, abstractmethod
from collections import deque
from dataclasses import dataclass
from enum import Enum


class State(Enum):
    CONFIRMED = 1  # TODO: the other states


class Pass(ABC):
    pass  # TODO: cost, of, and one subclass for each pass


# TODO: a dataclass for a booking and a class for a screening


class Festival:
    def __init__(self, screenings):
        pass  # TODO
    def book(self, s, name, k):
        return []  # TODO
    def cancel(self, b):
        return []  # TODO
    def info(self, b):
        return []  # TODO
    def show(self, s):
        return []  # TODO
    def money(self):
        return []  # TODO


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    try:
        Pass()
        print("abstract missing")
    except TypeError:
        print("abstract ok")
    festival = Festival([tuple(map(int, data[1 + i].split())) for i in range(n)])
    for line in data[1 + n:1 + n + q]:
        name, *args = line.split()
        out = getattr(festival, name)(*[int(a) if a.isdigit() else a for a in args])
        for text in out:
            print(text)


main()
