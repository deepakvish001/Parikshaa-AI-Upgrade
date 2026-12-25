import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    forts = []
    for i in range(m):
        forts += [int(data[2 + 2 * i])] * int(data[3 + 2 * i])
    who = ""
    for j in range(k):
        who += data[2 + 2 * m + 2 * j] * int(data[3 + 2 * m + 2 * j])
    sys.setrecursionlimit(10000)

    @lru_cache(None)
    def play(left, right):
        if left == right:
            return forts[left]
        turn = left + len(forts) - 1 - right
        options = (play(left + 1, right), play(left, right - 1))
        return max(options) if who[turn] == "A" else min(options)

    print(play(0, len(forts) - 1))


main()
