import sys
import math


def level(picture, group, gain, shift, eps):
    size = len(picture) // group
    fresh = []
    for first in range(0, len(picture), size):
        pool = [v for c in range(first, first + size) for v in picture[c]]
        mean = math.fsum(pool) / len(pool)
        spread = math.fsum((v - mean) ** 2 for v in pool) / len(pool)
        root = math.sqrt(spread + eps)
        for c in range(first, first + size):
            fresh.append([gain[c] * (v - mean) / root + shift[c] for v in picture[c]])
    return fresh


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        head = lines[at].split()
        N, C, H, W = (int(v) for v in head[:4])
        eps = float(head[4])
        groups = [int(v) for v in lines[at + 1].split()][1:]
        gain = [float(v) for v in lines[at + 2].split()]
        shift = [float(v) for v in lines[at + 3].split()]
        way = lines[at + 4].split()
        at += 5
        flat = H * W
        pictures = []
        for n in range(N):
            picture = []
            for c in range(C):
                if way[0] == "given":
                    picture.append([float(v) for v in lines[at].split()])
                    at += 1
                else:
                    a, b, first = int(way[1]), int(way[2]), (n * C + c) * flat
                    picture.append([(c % 7 + 1) * (((a * i * i + b * i) % 10007) / 100 - 40) for i in range(first, first + flat)])
            pictures.append(picture)
        for G in groups:
            fresh = [level(p, G, gain, shift, eps) for p in pictures]
            if way[0] == "given":
                for p in fresh:
                    for row in p:
                        print(" ".join("%.7f" % v for v in row))
            else:
                for c in range(C):
                    row = [v for p in fresh for v in p[c]]
                    four = (math.fsum(row) / len(row), math.fsum(v * v for v in row) / len(row), min(row), max(row))
                    print(" ".join("%.7f" % v for v in four))


main()
