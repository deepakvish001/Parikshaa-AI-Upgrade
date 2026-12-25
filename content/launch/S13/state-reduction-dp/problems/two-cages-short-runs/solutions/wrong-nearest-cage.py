import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit, p, q = data[:4]
    at, last, run, total = [p, q], -1, 0, 0
    for i in range(n):
        a, b = data[4 + 2 * i], data[5 + 2 * i]
        free = [c for c in (0, 1) if not (c == last and run == limit)]
        c = min(free, key=lambda x: abs(at[x] - a))
        run = run + 1 if c == last else 1
        last = c
        total += abs(at[c] - a) + abs(a - b)
        at[c] = b
    print(total)


main()
