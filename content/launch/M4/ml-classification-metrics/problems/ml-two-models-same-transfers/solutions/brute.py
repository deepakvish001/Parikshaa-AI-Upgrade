import sys
from fractions import Fraction


def places(scores, fraud):
    up = [s for s, f in zip(scores, fraud) if f == 1]
    down = [s for s, f in zip(scores, fraud) if f == 0]

    def beats(x, y):
        return 2 if x > y else (1 if x == y else 0)

    ups = [Fraction(sum(beats(x, y) for y in down), 2 * len(down)) for x in up]
    downs = [Fraction(sum(beats(x, y) for x in up), 2 * len(up)) for y in down]
    return ups, downs


def covariance(p, q):
    mp, mq = sum(p) / len(p), sum(q) / len(q)
    return sum((x - mp) * (y - mq) for x, y in zip(p, q)) / (len(p) - 1)


def compare_models(a, b, fraud):
    ua, da = places(a, fraud)
    ub, db = places(b, fraud)
    m, n = len(ua), len(da)
    s_aa = covariance(ua, ua) / m + covariance(da, da) / n
    s_bb = covariance(ub, ub) / m + covariance(db, db) / n
    s_ab = covariance(ua, ub) / m + covariance(da, db) / n
    v = s_aa + s_bb - 2 * s_ab
    auc_a, auc_b = sum(ua) / m, sum(ub) / m
    se = float(v) ** 0.5
    z = float(auc_a - auc_b) / se if v > 0 else 0.0
    return float(auc_a), float(auc_b), se, z


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k = data[at]
        at += 1
        a, b, fraud = data[at:at + k], data[at + k:at + 2 * k], data[at + 2 * k:at + 3 * k]
        at += 3 * k
        print("%.6f %.6f %.6f %.6f" % compare_models(a, b, fraud))


main()
