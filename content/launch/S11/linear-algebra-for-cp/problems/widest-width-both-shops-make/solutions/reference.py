import sys


def widest_common(a, b):
    basis = [None] * 60
    shared = [0] * 60
    for values, first in ((a, True), (b, False)):
        for v in values:
            part = v if first else 0
            while v:  # viz: reduce
                top = v.bit_length() - 1
                if basis[top] is None:
                    basis[top] = (v, part)
                    break
                u, p = basis[top]
                v ^= u
                part ^= p
            if v:
                continue
            while part:
                top = part.bit_length() - 1
                if not shared[top]:
                    shared[top] = part  # viz: share
                    break
                part ^= shared[top]
    best = 0
    for top in range(59, -1, -1):
        if best ^ shared[top] > best:
            best ^= shared[top]
    return best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        x, y = int(data[at]), int(data[at + 1])
        at += 2
        a = [int(s) for s in data[at:at + x]]
        at += x
        b = [int(s) for s in data[at:at + y]]
        at += y
        print(widest_common(a, b))


main()
