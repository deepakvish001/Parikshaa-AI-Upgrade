import sys
import math
from decimal import Decimal, getcontext

getcontext().prec = 50


def one_step(w, size, lr, decay):
    r = math.hypot(w[0], w[1])
    pull = size / r
    grad = (-w[1] / r * pull, w[0] / r * pull)
    return tuple(a - lr * (g + decay * a) for a, g in zip(w, grad))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, steps = int(data[at]), int(data[at + 3])
        words = data[at + 1:at + 3]
        lr, decay = float(words[0]), float(words[1])
        at += 4
        lengths, sizes = data[at:at + m], data[at + m:at + 2 * m]
        at += 2 * m
        rows, turn = [], 0.0
        for first, size in zip(lengths, sizes):
            w = (float(first), 0.0)
            still = 0
            for _ in range(steps):
                new = one_step(w, float(size), lr, decay)
                a, b = math.hypot(*w), math.hypot(*new)
                w = new
                still = still + 1 if abs(a - b) <= 4e-16 * a else 0
                if still == 50:
                    break
            low, high = Decimal("0.000001"), Decimal(10) ** 9
            keep = 1 - Decimal(words[0]) * Decimal(words[1])
            push = Decimal(words[0]) * Decimal(size)
            for _ in range(130):
                mid = (low + high) / 2
                if (keep * mid) ** 2 + (push / mid) ** 2 > mid ** 2:
                    low = mid
                else:
                    high = mid
            r = math.hypot(*w)
            rows.append((r, lr / (r * r), float(low)))
            u = one_step((float(low), 0.0), float(size), lr, decay)
            turn = math.degrees(abs(math.atan2(u[1], u[0])))
        print("%.9f" % turn)
        for row in rows:
            print("%.9f %.9f %.9f" % row)


main()
