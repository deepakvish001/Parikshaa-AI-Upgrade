import sys
from fractions import Fraction
from itertools import combinations, product


def main():
    data = [int(q) for q in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        G = data[at]
        size = data[at + 1:at + 1 + G]
        hits = data[at + 1 + G:at + 1 + 2 * G]
        at += 1 + 2 * G
        R = sum(hits)
        if R == 0:
            print("%.9f %.9f" % (0, 0))
            continue
        ways, start = [], 0
        for g, r in zip(size, hits):
            ways.append(list(combinations(range(start + 1, start + g + 1), r)))
            start += g
        total = squares = Fraction(0)
        count = 0
        for choice in product(*ways):
            places = [p for part in choice for p in part]
            ap = sum(Fraction(rank, p) for rank, p in enumerate(places, 1)) * 100 / R
            total += ap
            squares += ap * ap
            count += 1
        mean = total / count
        print("%.9f %.9f" % (float(mean), float(squares / count - mean * mean) ** 0.5))


main()
