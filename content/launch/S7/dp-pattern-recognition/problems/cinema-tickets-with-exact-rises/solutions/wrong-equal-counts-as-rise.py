import sys


def count_tickets(a, b, k):
    ways = [[[0] * 20 for _ in range(10)] for _ in range(19)]
    for last in range(10):
        ways[0][last][0] = 1
    for length in range(1, 19):
        for last in range(10):
            for need in range(19):
                for d in range(10):
                    rest = need - (d >= last)
                    if rest >= 0:
                        ways[length][last][need] += ways[length - 1][d][rest]

    def upto(x):
        if x == 0:
            return 0
        digits = [int(c) for c in str(x)]
        n = len(digits)
        total = 0
        for length in range(1, n):
            for first in range(1, 10):
                total += ways[length - 1][first][k]
        used = 0
        prev = 10
        for i in range(n):
            for d in range(1 if i == 0 else 0, digits[i]):
                need = k - used - (d >= prev)
                if need >= 0:
                    total += ways[n - 1 - i][d][need]
            used += prev < 10 and digits[i] >= prev
            prev = digits[i]
        if used == k:
            total += 1
        return total

    return upto(b) - upto(a - 1)


def main():
    a, b, k = map(int, sys.stdin.read().split())
    print(count_tickets(a, b, k))


main()
