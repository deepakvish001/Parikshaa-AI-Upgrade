import sys
from collections import deque


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k = next(data)
    q = next(data)
    nxt = {}
    prv = {}

    def link(x, y):
        nxt[x] = y
        prv[y] = x

    for t in range(1, k + 1):
        link(("h", t), ("e", t))

    def insert_after(x, first, last):
        y = nxt[x]
        link(x, first)
        link(last, y)

    def cut(first, last):
        link(prv[first], nxt[last])

    def number(x):
        return x if isinstance(x, int) else 0

    shed = deque()
    made = 0
    out = []
    for _ in range(q):
        op = next(data)
        if op == 1:
            made += 1
            insert_after(prv[("e", next(data))], made, made)
        elif op == 2:
            c, d = next(data), next(data)
            cut(c, c)
            insert_after(d, c, c)
        elif op == 3:
            a, b, t = next(data), next(data), next(data)
            cut(a, b)
            insert_after(prv[("e", t)], a, b)
        elif op == 4:
            c = next(data)
            cut(c, c)
        elif op == 5:
            out.append(str(number(nxt[next(data)])))
        elif op == 6:
            t = next(data)
            c = nxt[("h", t)]
            if isinstance(c, int):
                cut(c, c)
                shed.append(c)
        elif op == 7:
            t = next(data)
            if shed:
                c = shed.popleft()
                insert_after(("h", t), c, c)
        else:
            t = next(data)
            out.append(f"{number(nxt[('h', t)])} {number(prv[('e', t)])}")
    for t in range(1, k + 1):
        row = []
        c = nxt[("h", t)]
        while isinstance(c, int):
            row.append(str(c))
            c = nxt[c]
        out.append(" ".join(row) if row else "-")
    print("\n".join(out))


main()
