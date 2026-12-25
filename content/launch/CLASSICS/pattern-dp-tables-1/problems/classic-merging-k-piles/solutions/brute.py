import sys


def cheapest(row, k):
    if len(row) == 1:
        return 0
    best = None
    for i in range(len(row) - k + 1):
        poured = sum(row[i:i + k])
        rest = cheapest(row[:i] + [poured] + row[i + k:], k)
        if rest is not None and (best is None or poured + rest < best):
            best = poured + rest
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    answer = cheapest(data[2:], data[1])
    print(-1 if answer is None else answer)


main()
