import sys
from collections import deque

STATES = ("HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED")


class Academy:
    def __init__(self, c, h):
        # TODO: your state here
        pass


    def book(self, t, x, pr):
        return ""

    def pay(self, t, x):
        return ""

    def cancel(self, t, x):
        return ""

    def status(self, t, x):
        return ""

    def report(self, t):
        return ""


def main():
    data = sys.stdin.read().split("\n")
    c, h, q = map(int, data[0].split())
    academy = Academy(c, h)
    calls = {"BOOK": academy.book, "PAY": academy.pay, "CANCEL": academy.cancel,
             "STATUS": academy.status, "REPORT": academy.report}
    answers = []
    for i in range(1, q + 1):
        parts = data[i].split()
        answers.append(calls[parts[0]](*map(int, parts[1:])))  # viz: run
    print("\n".join(answers))


main()
