import sys
from collections import deque

STATES = ("HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED")


class Academy:
    def __init__(self, c, h):
        self.free = c
        self.hold = h
        self.state = {}
        self.prio = {}
        self.end = {}
        self.count = dict.fromkeys(STATES, 0)
        self.due = deque()
        self.stacks = [[], [], [], []]
        self.queues = [deque(), deque(), deque(), deque()]

    def _move(self, x, state):
        if x in self.state:
            self.count[self.state[x]] -= 1
        self.state[x] = state
        self.count[state] += 1

    def _start(self, x, at):
        self._move(x, "HELD")
        self.end[x] = at + self.hold
        self.due.append(x)
        self.stacks[self.prio[x]].append(x)

    def _release(self, at):
        for pr in (3, 2, 1):
            queue = self.queues[pr]
            while queue:
                x = queue.popleft()
                if self.state[x] == "WAITING":
                    self._start(x, at)
                    return
        self.free += 1

    def _advance(self, t):
        while self.due and self.end[self.due[0]] <= t:
            x = self.due.popleft()
            if self.state[x] == "HELD":
                self._move(x, "EXPIRED")
                self._release(self.end[x])

    def book(self, t, x, pr):
        self._advance(t)
        if x in self.state:
            return "ERR DUPLICATE"
        self.prio[x] = pr
        if self.free > 0:
            self.free -= 1
            self._start(x, t)
            return "HELD"
        for low in range(1, pr + 1):
            stack = self.stacks[low]
            while stack and self.state[stack[-1]] != "HELD":
                stack.pop()
            if stack:
                victim = stack.pop()
                self._move(victim, "BUMPED")
                self._start(x, t)
                return f"HELD BUMPED {victim}"
        self._move(x, "WAITING")
        self.queues[pr].append(x)
        return "WAITING"

    def pay(self, t, x):
        self._advance(t)
        if x not in self.state:
            return "ERR NO_BOOKING"
        if self.state[x] != "HELD":
            return "ERR NOT_HELD"
        self._move(x, "PAID")
        return "OK"

    def cancel(self, t, x):
        self._advance(t)
        if x not in self.state:
            return "ERR NO_BOOKING"
        was = self.state[x]
        if was not in ("HELD", "PAID", "WAITING"):
            return "ERR NOT_ACTIVE"
        self._move(x, "CANCELLED")
        if was != "WAITING":
            self._release(t)
        return "OK"

    def status(self, t, x):
        self._advance(t)
        return self.state.get(x, "ERR NO_BOOKING")

    def report(self, t):
        self._advance(t)
        return " ".join(str(self.count[s]) for s in STATES[:5])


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
