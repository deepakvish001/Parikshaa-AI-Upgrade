import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        n, size, shop, least, k = map(int, head[:5])
        s = float(head[5])
        table = [[int(x) for x in rows[at + 1 + i].split()] for i in range(n)]
        at += 1 + n
        here = there = 0
        for i in range(n):
            for x in table[i]:
                if i == shop:
                    here += x
                else:
                    there += x
        left = {}
        for w in range(size):
            if table[shop][w] >= least:
                other = sum(table[i][w] for i in range(n) if i != shop)
                left[w] = math.log(table[shop][w] + s) - math.log(here + s * size) - math.log(other + s) + math.log(there + s * size)
        out = []
        while left and len(out) < k:
            best = None
            for w in left:
                if best is None or round(left[w], 9) > round(left[best], 9):
                    best = w
            out.append("%d %.6f" % (best, left.pop(best)))
        print(" ".join([str(len(out))] + out))


main()
