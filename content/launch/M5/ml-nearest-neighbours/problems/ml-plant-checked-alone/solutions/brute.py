import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, m = data[at:at + 3]
        at += 3
        rows = []
        for i in range(n):
            rows.append(data[at:at + d + 1])
            at += d + 1
        spread = []
        for j in range(d):
            mean = sum(r[j] for r in rows) / n
            if min(r[j] for r in rows) == max(r[j] for r in rows):
                spread.append(0.0)
            else:
                spread.append((sum((r[j] - mean) ** 2 for r in rows) / n) ** 0.5)
        for _ in range(m):
            q = data[at:at + d]
            at += d
            far = []
            for r in rows:
                total = 0.0
                for j in range(d):
                    if spread[j] > 0:
                        total += ((q[j] - r[j]) / spread[j]) ** 2
                far.append(total ** 0.5)
            low = min(far)
            for i in range(n):
                if far[i] <= low + 1e-9:
                    print(rows[i][d], "%.6f" % far[i])
                    break


main()
