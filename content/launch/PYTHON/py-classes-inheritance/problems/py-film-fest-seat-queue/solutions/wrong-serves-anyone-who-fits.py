import sys
from abc import ABC, abstractmethod
from collections import deque
from dataclasses import dataclass
from enum import Enum


class State(Enum):
    CONFIRMED = 1
    WAITING = 2
    CANCELLED = 3


class Pass(ABC):
    most = 1000000

    @abstractmethod
    def cost(self, price, k):
        ...

    @classmethod
    def of(cls, name):
        return {"regular": Regular, "student": Student, "crew": Crew}[name]()


class Regular(Pass):
    def cost(self, price, k):
        return price * k


class Student(Pass):
    most = 4

    def cost(self, price, k):
        return price * k // 2


class Crew(Pass):
    most = 2

    def cost(self, price, k):
        return 0


@dataclass
class Booking:
    number: int
    screen: int
    kind: Pass
    seats: int
    state: State = State.WAITING
    paid: int = 0


class Screening:
    def __init__(self, seats, price):
        self.seats = seats
        self.free = seats
        self.price = price
        self.line = deque()


class Festival:
    def __init__(self, screenings):
        self.screens = [Screening(seats, price) for seats, price in screenings]
        self.bookings = []
        self.held = 0

    def _confirm(self, booking):
        screen = self.screens[booking.screen]
        screen.free -= booking.seats
        booking.state = State.CONFIRMED
        booking.paid = booking.kind.cost(screen.price, booking.seats)
        self.held += booking.paid

    def _serve(self, screen):
        lines = []
        for booking in list(screen.line):
            if booking.seats > screen.free:
                continue
            screen.line.remove(booking)
            self._confirm(booking)
            lines.append(f"promoted {booking.number} {booking.paid}")
        return lines

    def book(self, s, name, k):
        screen = self.screens[s - 1]
        kind = Pass.of(name)
        if k > kind.most or k > screen.seats:
            return ["not allowed"]
        booking = Booking(len(self.bookings) + 1, s - 1, kind, k)
        self.bookings.append(booking)
        if not screen.line and k <= screen.free:
            self._confirm(booking)
            return [f"{booking.number} confirmed {booking.paid}"]
        screen.line.append(booking)
        return [f"{booking.number} waiting"]

    def cancel(self, b):
        if b > len(self.bookings) or self.bookings[b - 1].state is State.CANCELLED:
            return ["no booking"]
        booking = self.bookings[b - 1]
        screen = self.screens[booking.screen]
        if booking.state is State.CONFIRMED:
            refund = max(0, booking.paid - 10 * booking.seats)
            booking.paid -= refund
            self.held -= refund
            screen.free += booking.seats
            lines = [f"refund {refund}"]
        else:
            screen.line.remove(booking)
            lines = ["removed"]
        booking.state = State.CANCELLED
        return lines + self._serve(screen)

    def info(self, b):
        if b > len(self.bookings):
            return ["no booking"]
        booking = self.bookings[b - 1]
        return [f"{booking.state.name} {booking.paid}"]

    def show(self, s):
        screen = self.screens[s - 1]
        return [f"free {screen.free} waiting {len(screen.line)}"]

    def money(self):
        return [str(self.held)]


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
