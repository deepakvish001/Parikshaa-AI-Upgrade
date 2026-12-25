import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    weights = data[2:2 + n]
    out = []
    for target in data[2 + n:]:
        best = -1
        for signs in itertools.product((-1, 0, 1), repeat=n):
            if sum(s * w for s, w in zip(signs, weights)) == target:
                used = sum(1 for s in signs if s != 0)
                if best < 0 or used < best:
                    best = used
        out.append(best)
    print(*out)


import itertools

main()
