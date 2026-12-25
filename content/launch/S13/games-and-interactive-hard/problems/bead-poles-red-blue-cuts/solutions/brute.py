import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beads = [""]
    for i in range(n):
        beads.append(beads[int(data[1 + i])] + data[1 + n][i])

    def outcome(first, second):
        @lru_cache(None)
        def mover_wins(a, b, turn):
            other = "B" if turn == "R" else "R"
            for cut in range(a):
                if first[cut] == turn and not mover_wins(cut, b, other):
                    return True
            for cut in range(b):
                if second[cut] == turn and not mover_wins(a, cut, other):
                    return True
            return False

        rani_starts = mover_wins(len(first), len(second), "R")
        bittu_starts = mover_wins(len(first), len(second), "B")
        if rani_starts and not bittu_starts:
            return 0
        if bittu_starts and not rani_starts:
            return 2
        return 1

    count = [0, 0, 0]
    for j in range(1, n + 1):
        for i in range(1, j):
            count[outcome(beads[i], beads[j])] += 1
    print(*count)


main()
