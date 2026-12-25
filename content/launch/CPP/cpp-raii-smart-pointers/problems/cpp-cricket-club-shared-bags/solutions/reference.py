import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    has = [0] * (n + 1)
    ident = {}
    holders = {}
    serial = 0
    out = []

    def drop(m):
        b = has[m]
        if b:
            holders[b] -= 1
            if holders[b] == 0:
                del holders[b]
            has[m] = 0

    for _ in range(q):
        op, m = next(data), next(data)
        if op == 1:
            v = next(data)
            drop(m)
            serial += 1
            has[m] = serial
            ident[serial] = v
            holders[serial] = 1
        elif op == 2:
            o = next(data)
            b = has[o]
            if has[m] != b:
                drop(m)
                if b:
                    has[m] = b
                    holders[b] += 1
        else:
            drop(m)
        b = has[m]
        out.append(f"{ident[b] if b else -1} {holders[b] if b else 0} {len(holders)}")
    print("\n".join(out))


main()
