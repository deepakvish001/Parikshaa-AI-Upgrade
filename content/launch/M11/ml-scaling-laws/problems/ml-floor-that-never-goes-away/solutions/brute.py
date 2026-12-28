import sys
from decimal import Decimal, getcontext


def main():
    getcontext().prec = 60
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, big = int(data[at]), int(data[at + 1]), Decimal(data[at + 2])
        at += 3
        rows = []
        for _ in range(3):
            rows.append([Decimal(x) for x in data[at:at + n]])
            at += n
        N, y, w = rows
        powers = [Decimal(x) for x in data[at:at + q]]
        at += q
        s1 = sum(w)
        sy = sum(p * v for p, v in zip(w, y))
        laws = []
        for b in powers:
            u = [v ** -b for v in N]
            su = sum(p * v for p, v in zip(w, u))
            suu = sum(p * v * v for p, v in zip(w, u))
            suy = sum(p * v * z for p, v, z in zip(w, u, y))
            below = s1 * suu - su * su
            tries = [((suu * sy - su * suy) / below, (s1 * suy - su * sy) / below), (Decimal(0), suy / suu)]
            for c, a in tries:
                if c >= 0 and a >= 0:
                    e = sum(p * (z - c - a * v) ** 2 for p, z, v in zip(w, y, u))
                    laws.append((b, c, c + a * big ** -b, e))
        flat = sy / s1
        laws.append((Decimal(0), flat, flat, sum(p * (z - flat) ** 2 for p, z in zip(w, y))))
        least = min(law[3] for law in laws)
        near = [law for law in laws if law[3] <= least + Decimal("1e-9")]
        b = min(law[0] for law in near)
        best = min((law for law in near if law[0] == b), key=lambda law: law[3])
        print("%.9f %.9f %.9f %.9f" % tuple(float(v) for v in best))


main()
