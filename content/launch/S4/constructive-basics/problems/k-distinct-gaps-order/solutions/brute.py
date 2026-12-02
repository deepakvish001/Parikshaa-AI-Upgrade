import sys
from itertools import permutations

# Tries every order of the tiles 1..n (in lexicographic order) and prints the first one whose
# hops take exactly k different values. Only for small n.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        found = None
        for p in permutations(range(1, n + 1)):
            if len({abs(p[i] - p[i + 1]) for i in range(n - 1)}) == k:
                found = p
                break
        out.append(" ".join(map(str, found)) if found else "-1")
    print("\n".join(out))


main()
