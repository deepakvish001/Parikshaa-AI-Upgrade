import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    sys.setrecursionlimit(10000)

    def best(i, t):
        if i == len(v):
            return 0
        take = v[i] // (2 ** t) + best(i + 1, t + 1)
        rest = best(i + 1, max(t - 1, 0))
        return max(take, rest)

    print(best(0, 0))


main()
