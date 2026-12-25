import sys
from math import gcd


def wheel_log(n, lines):
    # lines holds (kind, a, b, d); d is 0 for a question. Return the output lines joined by "\n".
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    shift = [0] * (n + 1)
    out = []
    g = 0

    def find(x):
        total = 0
        while parent[x] != x:
            total += shift[x]
            x = parent[x]
        return x, total

    for t, (kind, a, b, d) in enumerate(lines):
        ra, pa = find(a)
        rb, pb = find(b)
        if kind == 1:
            if ra == rb:
                gap = abs(pa + d - pb)
                g = min(g, gap) if g and gap else g or gap
            else:
                w = pa + d - pb
                if size[ra] < size[rb]:
                    ra, rb, w = rb, ra, -w
                parent[rb] = ra
                shift[rb] = w
                size[ra] += size[rb]
            out.append(str(g))  # viz: note
        else:
            if ra != rb:
                reply = "?"
            elif g:
                reply = str((pb - pa) % g)
            else:
                reply = str(pb - pa)
            out.append(reply)  # viz: ask
    return "\n".join(out)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = 2
    lines = []
    for _ in range(q):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        d = 0
        if kind == 1:
            d = int(data[pos])
            pos += 1
        lines.append((kind, a, b, d))
    print(wheel_log(n, lines))


main()
