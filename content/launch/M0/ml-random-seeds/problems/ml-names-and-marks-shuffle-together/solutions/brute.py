import sys
import numpy  # only for the random order


def main():
    rows = [l.split() for l in sys.stdin.read().split("\n") if l.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        n, d, seed = [int(w) for w in rows[at]]
        children = rows[at + 1:at + 1 + n]
        at += 1 + n
        for old in numpy.random.default_rng(seed).permutation(n).tolist():
            child = children[old]
            print(child[0] + " " + " ".join(str(int(w)) for w in child[1:]))


main()
