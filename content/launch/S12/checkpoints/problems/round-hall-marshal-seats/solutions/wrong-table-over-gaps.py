import sys


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    mod = 1000000007
    free = n - k * (a + 1)
    if free < 0:
        print(0)
        return
    row = [1] + [0] * free
    for _ in range(k):
        new = [0] * (free + 1)
        window = 0
        for s in range(free + 1):
            window += row[s]
            if s > b - a:
                window -= row[s - (b - a) - 1]
            new[s] = window % mod
        row = new
    print(row[free] * n % mod * pow(k, mod - 2, mod) % mod)


main()
