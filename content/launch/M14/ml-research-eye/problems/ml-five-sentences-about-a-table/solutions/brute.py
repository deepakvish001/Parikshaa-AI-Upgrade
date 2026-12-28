import sys
from fractions import Fraction
from itertools import product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, q = (int(v) for v in data[at:at + 3])
        at += 3
        places = [int(v) for v in data[at:at + c]]
        at += c
        ends = []
        for _ in range(r):
            row = []
            for v, d in zip(data[at:at + c], places):
                half = Fraction(1, 2 * 10 ** d)
                row.append((max(Fraction(0), Fraction(v) - half), min(Fraction(100), Fraction(v) + half)))
            ends.append(row)
            at += c
        for _ in range(q):
            kind, j, a, b, x = data[at], int(data[at + 1]), int(data[at + 2]), int(data[at + 3]), Fraction(data[at + 4])
            at += 5
            seen = set()
            if kind == "best":
                for vals in product(*[ends[i][j] for i in range(r)]):
                    seen.add(all(vals[a] > v for i, v in enumerate(vals) if i != a))
            elif kind in ("mean", "wins"):
                for vals in product(*(ends[a] + ends[b])):
                    A, B = vals[:c], vals[c:]
                    if kind == "mean":
                        seen.add(sum(A) / c - sum(B) / c >= x)
                    else:
                        seen.add(sum(1 for u, v in zip(A, B) if u > v) >= x)
            else:
                for A, B in product(ends[a][j], ends[b][j]):
                    if kind == "points":
                        seen.add(A - B >= x)
                    elif kind == "better":
                        seen.add(A - B >= x / 100 * B)
                    elif kind == "cut":
                        seen.add((100 - B) - (100 - A) >= x / 100 * (100 - B))
                    else:
                        seen.add(100 - B >= x * (100 - A))
            print(-1 if len(seen) == 2 else int(seen.pop()))


main()
