import sys


def lowest(rising, lo, hi):
    if rising(lo):
        return lo
    if not rising(hi):
        return hi
    a, b = lo, hi
    for _ in range(200):
        mid = (a + b) / 2
        if rising(mid):
            b = mid
        else:
            a = mid
    return (a + b) / 2


def main():
    rows = sys.stdin.read().split("\n")
    for text in rows[1:int(rows[0]) + 1]:
        eps, m2, m3, lo, hi = map(float, text.split())
        h1 = lowest(lambda h: m2 / 2 - 2 * eps / (h * h) >= 0, lo, hi)
        h2 = lowest(lambda h: m3 * h / 3 - eps / (h * h) >= 0, lo, hi)
        e1 = m2 * h1 / 2 + 2 * eps / h1
        e2 = m3 * h2 * h2 / 6 + eps / h2
        print("%.9f %.9f %.9f %.9f" % (h1, e1, h2, e2))


main()
