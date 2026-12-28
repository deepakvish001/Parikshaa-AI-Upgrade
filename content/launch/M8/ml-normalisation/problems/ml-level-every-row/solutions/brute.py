import sys
import math


def level_row(row, gain, shift, eps):
    size = len(row)
    mean = math.fsum(row) / size
    spread = math.fsum((v - mean) ** 2 for v in row) / size
    power = math.fsum(v * v for v in row) / size
    a = [g * (v - mean) / math.sqrt(spread + eps) + s for v, g, s in zip(row, gain, shift)]
    b = [g * v / math.sqrt(power + eps) for v, g in zip(row, gain)]
    return a, b


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        head = lines[at].split()
        rows = int(head[0]) * int(head[1])
        eps = float(head[3])
        gain = [float(v) for v in lines[at + 1].split()]
        shift = [float(v) for v in lines[at + 2].split()]
        at += 3
        both = [level_row([float(v) for v in lines[at + r].split()], gain, shift, eps) for r in range(rows)]
        at += rows
        for way in (0, 1):
            for pair in both:
                print(" ".join("%.7f" % v for v in pair[way]))


main()
