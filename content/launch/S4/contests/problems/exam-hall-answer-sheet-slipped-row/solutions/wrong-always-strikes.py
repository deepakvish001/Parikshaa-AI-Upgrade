import sys


def best_score(n, key, sheet):
    # key[i] is the right option, sheet[i] is row i. Return the best total.
    def marks(right, mark):
        if mark == ".":
            return 0
        return 3 if right == mark else -1

    above = sum(marks(key[i], sheet[i]) for i in range(n))
    best = -10 ** 9
    below = 0
    for p in range(n - 1, -1, -1):
        above -= marks(key[p], sheet[p])
        if p + 1 < n:
            below += marks(key[p], sheet[p + 1])
        best = max(best, above + below)  # viz: strike
    return best


def main():
    data = sys.stdin.read().split()
    print(best_score(int(data[0]), data[1], data[2]))


main()
