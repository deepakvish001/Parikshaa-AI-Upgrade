import sys


def go(i, runs, rest):
    if i >= len(runs):
        return 0
    return max(go(i + 1, runs, rest), runs[i] + go(i + rest[i] + 1, runs, rest))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(go(0, data[1:n + 1], data[n + 1:]))


main()
