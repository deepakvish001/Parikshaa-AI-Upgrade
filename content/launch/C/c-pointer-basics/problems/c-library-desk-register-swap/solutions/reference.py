import sys


def main():
    import sys
    it = iter(sys.stdin.buffer.read().split())
    m, q = int(next(it)), int(next(it))
    desk = [int(next(it)) for _ in range(m)]
    cupboard = [int(next(it)) for _ in range(m)]
    out = []
    for _ in range(q):
        op = next(it)
        if op == b"1":
            desk, cupboard = cupboard, desk
            out.append(str(desk[0]))
            continue
        i = int(next(it))
        v = int(next(it)) if op == b"2" else 0
        if not 1 <= i <= m:
            out.append("NO")
        elif op == b"2":
            desk[i - 1] += v
            out.append(str(desk[i - 1]))
        else:
            out.append(f"{desk[i - 1]} {cupboard[i - 1]}")
    print("\n".join(out))


main()
