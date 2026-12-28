import sys
from fractions import Fraction


def gap_left(w, wy, b, by, x, r):
    # y's lead over the rival when every pixel does its worst within r
    lead = by - b
    for a, c, p in zip(w, wy, x):
        lo, hi = max(0, p - r), min(255, p + r)
        lead += min((c - a) * lo, (c - a) * hi)
    return lead


def main():
    data = [int(q) for q in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, d, y = data[at:at + 3]
        at += 3
        x = data[at:at + d]
        at += d
        rows, b = [], []
        for _ in range(k):
            rows.append(data[at:at + d])
            b.append(data[at + d])
            at += d + 1
        radii, whole = [], []
        for j in range(k):
            if j == y:
                radii.append(Fraction(0))
                continue
            old, found = None, Fraction(-1)
            for r in range(256):
                now = gap_left(rows[j], rows[y], b[j], b[y], x, r)
                if now <= 0:
                    found = Fraction(0) if r == 0 else r - 1 + Fraction(old, old - now)
                    whole.append(r)
                    break
                old = now
            radii.append(found)
        real = [q for j, q in enumerate(radii) if j != y and q >= 0]
        print(" ".join("%.6f" % float(q) for q in radii))
        print("%.6f %.6f" % (float(min(real)) if real else -1, min(whole) if whole else -1))


main()
