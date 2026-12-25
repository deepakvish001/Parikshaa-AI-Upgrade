import sys


def count_cadets(n, m, a, b):
    # Return (how many cadets can be set by hand, the smallest of them), or (0, 0).
    total = 0
    weighted = 0
    for i in range(1, n + 1):
        gap = b[i - 1] - a[i - 1]
        total = (total + gap) % m  # viz: add
        weighted = (weighted + i * gap) % m
    count = 0
    first = 0
    for i in range(1, n + 1):
        if total == 0 or i * total % m == weighted:
            count += 1
            if first == 0:
                first = i
    return count, first


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(*count_cadets(n, m, data[2:2 + n], data[2 + n:2 + 2 * n]))


main()
