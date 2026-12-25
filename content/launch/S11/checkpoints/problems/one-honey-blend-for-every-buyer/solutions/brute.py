import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k, s = data[0], data[1], data[2]
    w = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
    best = None

    def fill(jar, left):
        nonlocal best
        if len(jar) == k - 1:
            jar = jar + [left]
            total = sum(abs(a - b) for row in w for a, b in zip(row, jar))
            if best is None or total < best:
                best = total
            return
        for grams in range(left + 1):
            fill(jar + [grams], left - grams)

    fill([], s)
    print(best)


main()
