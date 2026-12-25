import sys
from collections import deque


class DutyCircle:
    def __init__(self, names):
        self.q = deque(names)

    def turn(self, k):
        self.q.rotate(abs(k))

    def go_home(self):
        if self.q:
            self.q.popleft()

    def join(self, name):
        self.q.append(name)

    def front(self):
        return self.q[0] if self.q else "-"

    def line(self):
        return list(self.q)


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    circle = DutyCircle(lines[1].split())
    for text in lines[2:q + 2]:
        part = text.split()
        if part[0] == "R":
            circle.turn(int(part[1]))
        elif part[0] == "D":
            circle.go_home()
        elif part[0] == "J":
            circle.join(part[1])
        else:
            print(circle.front())
    everyone = circle.line()
    print(" ".join(everyone) if everyone else "-")


main()
