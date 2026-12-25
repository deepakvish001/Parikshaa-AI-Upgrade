import sys


def widest_common(a, b):
    def reduced(values):
        rows = {}
        for v in values:
            for t in sorted(rows, reverse=True):
                if v >> t & 1:
                    v ^= rows[t]
            if v:
                p = v.bit_length() - 1
                for t in rows:
                    if rows[t] >> p & 1:
                        rows[t] ^= v
                rows[p] = v
        return set(rows.values())

    x = 0
    for v in sorted(reduced(a) & reduced(b), reverse=True):
        x = max(x, x ^ v)
    return x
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
