import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    bags = data[2:]
    share = [0] * k
    best = sum(bags)

    def give(i):
        nonlocal best
        if i == n:
            best = min(best, max(share))
            return
        for child in range(k):
            share[child] += bags[i]
            give(i + 1)
            share[child] -= bags[i]

    give(0)
    print(best)


main()
