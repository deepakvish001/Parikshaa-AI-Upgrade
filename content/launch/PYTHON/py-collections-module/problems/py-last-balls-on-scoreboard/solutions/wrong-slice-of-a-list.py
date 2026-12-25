import sys
from collections import deque


class Scoreboard:
    def __init__(self, k):
        self.balls = []
        self.k = k

    def add(self, run):
        self.balls.append(run)

    def reset(self):
        self.balls.clear()

    def show(self):
        last = self.balls[-self.k:]
        text = " ".join(map(str, last)) if last else "-"
        return f"{sum(last)}: {text}"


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
