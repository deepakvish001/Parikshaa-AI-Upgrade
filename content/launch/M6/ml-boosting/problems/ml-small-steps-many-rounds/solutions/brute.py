import sys


def gap_after(gap, rows, rate, lam, rounds, tol):
    left, need = [], []
    for g, n in zip(gap, rows):
        now, k, at_end, closed = g, 0, None, None
        while at_end is None or closed is None:
            if k == rounds:
                at_end = now
            if closed is None and abs(now) <= tol * (1 + 0.000000001):
                closed = k
            now -= rate * (n * now) / (n + lam)
            k += 1
        left.append(at_end)
        need.append(closed)
    return left, need


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        rate, lam, rounds, tol = float(data[at + 1]), float(data[at + 2]), int(data[at + 3]), float(data[at + 4])
        at += 5
        gap = [float(v) for v in data[at:at + k]]
        at += k
        rows = [int(v) for v in data[at:at + k]]
        at += k
        left, need = gap_after(gap, rows, rate, lam, rounds, tol)
        print(" ".join("%.9f" % v for v in left))
        print(" ".join("%d" % v for v in need))


main()
