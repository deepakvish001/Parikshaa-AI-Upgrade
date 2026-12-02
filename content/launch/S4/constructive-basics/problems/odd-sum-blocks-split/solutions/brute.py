import sys
from itertools import combinations

# Tries every set of k - 1 cut points (a cut after page c, 1 <= c <= n - 1) and prints the
# first split where every booklet has an odd total. Only for small n.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        found = None
        for cuts in combinations(range(1, n), k - 1):
            ends = list(cuts) + [n]
            start = 0
            good = True
            for e in ends:
                if sum(a[start:e]) % 2 == 0:
                    good = False
                    break
                start = e
            if good:
                found = ends
                break
        if found:
            out.append("YES")
            out.append(" ".join(map(str, found)))
        else:
            out.append("NO")
    print("\n".join(out))


main()
