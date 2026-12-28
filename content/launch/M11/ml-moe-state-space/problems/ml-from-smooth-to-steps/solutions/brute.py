import sys
import math


def area(a, step):
    z = a * step
    if abs(z) > 0.7:
        return (math.exp(z) - 1.0) / a
    term, total = step, 0.0
    for j in range(2, 40):
        total += term
        term = term * z / j
    return total


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, m, step, rule = lines[at].split()
        n, step = int(n), float(step)
        rates = [float(v) for v in lines[at + 1].split()]
        for i in range(n):
            row = [float(v) for v in lines[at + 2 + i].split()]
            a = rates[i]
            if rule == "hold":
                keep = math.exp(a * step)
                gain = area(a, step)
            else:
                # new * (1 - half) = old * (1 + half) + step * push
                half = a * step / 2
                keep = (1 + half) / (1 - half)
                gain = step / (1 - half)
            print(" ".join("%.9f" % v for v in [keep] + [gain * b for b in row]))
        at += 2 + n


main()
