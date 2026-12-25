import heapq
import sys


class Desk:
    def __init__(self):
        pass
    def run(self, words, stamp):
        # TODO: your code here
        return ""


def main():
    lines = sys.stdin.read().split("\n")
    desk = Desk()
    print("\n".join(desk.run(lines[i].split(), i) for i in range(1, int(lines[0]) + 1)))


main()
