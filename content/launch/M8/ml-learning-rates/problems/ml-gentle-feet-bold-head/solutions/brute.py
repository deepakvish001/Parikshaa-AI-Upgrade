import sys
import math


def length(v):
    return math.sqrt(math.fsum(a * a for a in v))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, steps = int(data[at]), int(data[at + 1])
        base, fade, decay, keep, cap = [float(v) for v in data[at + 2:at + 7]]
        at += 7
        for layer in range(m):
            axes = int(data[at])
            size = 1
            for v in data[at + 1:at + 1 + axes]:
                size *= int(v)
            at += 1 + axes
            w = [float(v) for v in data[at:at + size]]
            goal = [float(v) for v in data[at + size:at + 2 * size]]
            at += 2 * size
            rate = base
            for _ in range(m - 1 - layer):
                rate *= fade
            speed = [0.0] * size
            for _ in range(steps):
                push = [(a - g) + decay * a for a, g in zip(w, goal)]
                long_w, long_u = length(w), length(push)
                trust = 1.0
                if long_w > 0 and long_u > 0:
                    trust = min(cap, long_w / long_u)
                speed = [keep * s + rate * trust * u for s, u in zip(speed, push)]
                w = [a - s for a, s in zip(w, speed)]
            print("%.9f %.9f %.9f" % (length(w), length([a - g for a, g in zip(w, goal)]), w[-1]))


main()
