import sys


def best_weaker_bundle(codes):
    total = 0
    for c in codes:
        total ^= c  # viz: total
    top = 0
    if total:
        top = 1 << (total.bit_length() - 1)
    pivot = 0
    basis = [0] * 60
    for c in codes:
        v = c
        if v & top:
            if not pivot:
                pivot = v
            v ^= pivot
        while v:  # viz: add
            b = v.bit_length() - 1
            if not basis[b]:
                basis[b] = v
                break
            v ^= basis[b]
    best = 0
    for b in range(59, -1, -1):
        if best ^ basis[b] > best:
            best ^= basis[b]
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(best_weaker_bundle([int(x) for x in data[1:1 + n]]))


main()
