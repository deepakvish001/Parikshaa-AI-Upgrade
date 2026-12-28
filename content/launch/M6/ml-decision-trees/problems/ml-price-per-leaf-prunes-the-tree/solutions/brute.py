import sys
from fractions import Fraction


def cheapest(left, right, cost, v):
    """{number of leaves: smallest cost of a pruned tree under v with that many leaves}"""
    best = {1: cost[v]}
    if left[v] >= 0:
        a = cheapest(left, right, cost, left[v])
        b = cheapest(left, right, cost, right[v])
        for i in a:
            for j in b:
                if i + j not in best or a[i] + b[j] < best[i + j]:
                    best[i + j] = a[i] + b[j]
    return best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nodes, q = int(data[at]), int(data[at + 1])
        at += 2
        rows = [[int(v) for v in data[at + 3 * i:at + 3 * i + 3]] for i in range(nodes)]
        at += 3 * nodes
        asked = [Fraction(v) for v in data[at:at + q]]
        at += q
        table = cheapest([r[0] for r in rows], [r[1] for r in rows], [r[2] for r in rows], 0)

        def kept(price):
            return min((c + price * k, k) for k, c in table.items())[1]

        marks = {Fraction(0)}
        for i in table:
            for j in table:
                if i < j and table[i] > table[j]:
                    marks.add(Fraction(table[i] - table[j], j - i))
        shown = []
        for price in sorted(marks):
            k = kept(price)
            if not shown or k != shown[-1][1]:
                shown.append((price, k))
        print(len(shown))
        for price, k in shown:
            print("%.6f %d" % (float(price), k))
        print(" ".join(str(kept(p)) for p in asked))


main()
