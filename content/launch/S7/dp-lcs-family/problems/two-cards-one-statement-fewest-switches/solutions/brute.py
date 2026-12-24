import sys


def main():
    a, b, c = sys.stdin.read().split()
    best = -1
    for places in itertools.combinations(range(len(c)), len(a)):
        chosen = set(places)
        first = "".join(c[i] for i in places)
        second = "".join(c[i] for i in range(len(c)) if i not in chosen)
        if first != a or second != b:
            continue
        flips = sum((i in chosen) != (i - 1 in chosen) for i in range(1, len(c)))
        if best < 0 or flips < best:
            best = flips
    print(best)


import itertools

main()
