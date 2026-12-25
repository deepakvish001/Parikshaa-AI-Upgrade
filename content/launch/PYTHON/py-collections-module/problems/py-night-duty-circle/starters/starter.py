import sys
from collections import deque


# Write the class DutyCircle here.
class DutyCircle:
    def __init__(self, names):
        pass
    def turn(self, k):
        pass
    def go_home(self):
        pass
    def join(self, name):
        pass
    def front(self):
        return ""
    def line(self):
        return []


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
