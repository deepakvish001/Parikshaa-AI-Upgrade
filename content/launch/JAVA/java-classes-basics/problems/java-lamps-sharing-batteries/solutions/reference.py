import sys


def main():
    data = iter(sys.stdin.read().split())
    num = lambda: int(next(data))
    m, n, q = num(), num(), num()
    cap = [num() for _ in range(m)]
    left = cap[:]
    lamps = []
    for _ in range(n):
        b = num() - 1
        lamps.append([b, num()])
    out = []
    for _ in range(q):
        op, a, x = num(), num() - 1, num()
        if op == 1:
            b, d = lamps[a]
            ok = d * x <= left[b]
            if ok:
                left[b] -= d * x
            out.append(("yes " if ok else "no ") + str(left[b]))
        elif op == 2:
            lamps[a][0] = x - 1
            out.append(str(left[x - 1]))
        else:
            left[a] = min(cap[a], left[a] + x)
            out.append(str(left[a]))
    print("\n".join(out))


main()
