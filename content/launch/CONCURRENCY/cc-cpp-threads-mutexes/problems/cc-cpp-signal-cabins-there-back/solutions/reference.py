import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    for i in range(d[0]):
        k, m = d[1 + 2 * i], d[2 + 2 * i]
        path = list(range(k)) + list(range(k - 2, 0, -1))
        print(*[f"{t}:{path[(t - 1) % len(path)]}" for t in range(1, m + 1)])


main()
