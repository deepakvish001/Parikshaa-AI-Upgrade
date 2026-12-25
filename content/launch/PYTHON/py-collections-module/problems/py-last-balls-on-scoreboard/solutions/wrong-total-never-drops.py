import sys
from collections import deque


class Scoreboard:
    def __init__(self, k):
        self.balls = deque(maxlen=k)
        self.total = 0

    def add(self, run):
        self.balls.append(run)
        self.total += run

    def reset(self):
        self.balls.clear()
        self.total = 0

    def show(self):
        text = " ".join(map(str, self.balls)) if self.balls else "-"
        return f"{self.total}: {text}"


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
