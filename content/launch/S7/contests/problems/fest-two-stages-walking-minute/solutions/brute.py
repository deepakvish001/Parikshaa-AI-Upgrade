import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1:1 + n], data[1 + n:]]
    best = 0
    for start in (0, 1):
        for mask in range(1 << n):
            at, total = start, 0
            for i in range(n):
                to = mask >> i & 1
                if to == at:
                    total += rows[at][i]
                at = to
            best = max(best, total)
    print(best)


main()
