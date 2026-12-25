import sys
from collections import deque


# Write the class Scoreboard here.
class Scoreboard:
    def __init__(self, k):
        pass
    def add(self, run):
        pass
    def reset(self):
        pass
    def show(self):
        return ""


def main():
    lines = sys.stdin.read().split("\n")
    k, q = map(int, lines[0].split())
    board = Scoreboard(k)
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "B":
            board.add(int(part[1]))
        elif part[0] == "R":
            board.reset()
        else:
            print(board.show())


main()
