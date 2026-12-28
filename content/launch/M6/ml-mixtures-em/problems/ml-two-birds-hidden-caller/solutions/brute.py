import sys
import math


def learn_two_birds(longs, totals, a, b, q, rounds):
    for _ in range(rounds):
        long_a = all_a = long_b = all_b = mornings = 0.0
        for s, m in zip(longs, totals):
            one = math.log(q) + s * math.log(a) + (m - s) * math.log(1 - a)
            two = math.log(1 - q) + s * math.log(b) + (m - s) * math.log(1 - b)
            top = max(one, two)
            pa, pb = math.exp(one - top), math.exp(two - top)
            ra, rb = pa / (pa + pb), pb / (pa + pb)
            long_a += ra * s
            all_a += ra * m
            long_b += rb * s
            all_b += rb * m
            mornings += ra
        if all_a >= 1e-9:
            a = long_a / all_a
        if all_b >= 1e-9:
            b = long_b / all_b
        q = mornings / len(longs)
        a, b, q = [min(0.999, max(0.001, v)) for v in (a, b, q)]
    return a, b, q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds = int(data[at]), int(data[at + 1])
        a, b, q = [float(v) for v in data[at + 2:at + 5]]
        at += 5
        longs = [int(v) for v in data[at:at + n]]
        at += n
        totals = [int(v) for v in data[at:at + n]]
        at += n
        print("%.6f %.6f %.6f" % learn_two_birds(longs, totals, a, b, q, rounds))


main()
