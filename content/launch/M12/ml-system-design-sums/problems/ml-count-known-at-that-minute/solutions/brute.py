import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, alive, fallback = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        records = []
        for _ in range(n):
            records.append((int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])))
            at += 4
        values, ages = [], []
        for _ in range(m):
            who, now = int(data[at]), int(data[at + 1])
            at += 2
            best = None
            for d, measured, delay, value in records:
                if d != who or measured + delay > now:
                    continue
                if best is None or measured > best[0] or (measured == best[0] and delay >= best[1]):
                    best = (measured, delay, value)
            if best is None or now - best[0] > alive:
                values.append(fallback)
                ages.append(-1)
            else:
                values.append(best[2])
                ages.append(now - best[0])
        print(" ".join("%.2f" % v for v in values))
        print(" ".join(map(str, ages)))


main()
