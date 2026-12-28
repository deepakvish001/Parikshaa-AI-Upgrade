import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W = int(data[at]), int(data[at + 1])
        at += 2
        px = [int(x) for x in data[at:at + H * W]]
        at += H * W
        n = len(px)
        found = []
        for T in range(255):
            ink = [v for v in px if v <= T]
            paper = [v for v in px if v > T]
            if not ink or not paper:
                continue
            gap = Fraction(sum(ink), len(ink)) - Fraction(sum(paper), len(paper))
            found.append((T, Fraction(len(ink) * len(paper), n * n) * gap * gap))
        if not found:
            print("-1 0.000000 0.000000")
            continue
        best = max(b for _, b in found)
        T = min(T for T, b in found if best - b < Fraction(1, 10 ** 9))
        mean = Fraction(sum(px), n)
        spread = sum((v - mean) ** 2 for v in px) / n
        print("%d %.6f %.6f" % (T, float(best), float(best / spread)))


main()
