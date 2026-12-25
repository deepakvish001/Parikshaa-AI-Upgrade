import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    total = 0
    basis = {}
    for t in data[1:1 + n]:
        v = int(t)
        total ^= v
        while v:
            b = v.bit_length() - 1
            if b not in basis:
                basis[b] = v
                break
            v ^= basis[b]
    vectors = list(basis.values())
    x = 0
    best = 0
    for step in range(1, 1 << len(vectors)):
        x ^= vectors[(step & -step).bit_length() - 1]
        y = min(x, x ^ total)
        if y > best:
            best = y
    print(best)


main()
