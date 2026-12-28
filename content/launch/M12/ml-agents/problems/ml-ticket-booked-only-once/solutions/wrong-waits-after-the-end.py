import sys
import numpy as np


class Server:
    def __init__(self, seats):
        self.left = np.array(seats, dtype=np.int64)
        self.tickets = {}
        self.script = iter("")

    def call(self, key, train):
        what = next(self.script, "d")
        if what == "d":
            return "down", 0
        if what == "n":
            return "timeout", 0
        if key not in self.tickets and self.left[train] > 0:
            self.left[train] -= 1
            self.tickets[key] = len(self.tickets) + 1
        if what == "l":
            return "timeout", 0
        if key in self.tickets:
            return "booked", self.tickets[key]
        return "full", 0


def book(server, order, who, train, tries, base, cap):
    key = "order-%d" % order
    waited, lost = 0, False
    for k in range(tries):
        if k > 0:
            waited += min(cap, base * 2 ** (k - 1))
        word, ticket = server.call(key, train)
        if word in ("booked", "full"):
            return word, ticket, waited
        if word == "timeout":
            lost = True
        if k == tries - 1:
            waited += min(cap, base * 2 ** k)
    return "unsure" if lost else "failed", 0, waited


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, trains, tries, base, cap = (int(x) for x in rows[at].split())
        server = Server([int(x) for x in rows[at + 1].split()])
        at += 2
        for _ in range(n):
            order, who, train, script = rows[at].split()
            at += 1
            server.script = iter(script)
            print(*book(server, int(order), who, int(train), tries, base, cap))
        print("seats", len(server.tickets))


main()
