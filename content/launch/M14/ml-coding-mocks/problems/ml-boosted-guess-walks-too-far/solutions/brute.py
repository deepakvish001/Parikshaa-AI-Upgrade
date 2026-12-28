import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, m, rounds = (int(v) for v in data[at:at + 4])
        rate = float(data[at + 4])
        at += 5
        x = table(n, d)
        y = table(1, n)[0]
        new = table(m, d)
        base = sum(y) / n
        stumps = []

        def guess(row):
            total = base
            for c, cut, low, high in stumps:
                total += rate * (low if row[c] <= cut else high)
            return total

        errors = []
        for _ in range(rounds):
            gap = [y[i] - guess(x[i]) for i in range(n)]
            tried = []
            for c in range(d):
                seen = sorted(set(row[c] for row in x))
                for a, b in zip(seen, seen[1:]):
                    cut = (a + b) / 2
                    low = [g for row, g in zip(x, gap) if row[c] <= cut]
                    high = [g for row, g in zip(x, gap) if row[c] > cut]
                    p, q = sum(low) / len(low), sum(high) / len(high)
                    bad = sum((g - p) ** 2 for g in low) + sum((g - q) ** 2 for g in high)
                    tried.append((bad, c, cut, p, q))
            if tried:
                least = min(item[0] for item in tried)
                stumps.append(next(item[1:] for item in tried if item[0] <= least + 1e-6))
            errors.append(sum((y[i] - guess(x[i])) ** 2 for i in range(n)) / n)
        print(" ".join("%.6f" % v for v in errors))
        print(" ".join("%.6f" % guess(row) for row in new))


main()
