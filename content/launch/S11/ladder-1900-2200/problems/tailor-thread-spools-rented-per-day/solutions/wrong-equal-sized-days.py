import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    col = data[2:]
    total = 0
    for d in range(k):
        day = col[d * n // k:(d + 1) * n // k]
        first = {}
        for p, c in enumerate(day):
            first.setdefault(c, p)
        last = {c: p for p, c in enumerate(day)}
        total += sum(last[c] - first[c] for c in first)
    print(total)


main()
