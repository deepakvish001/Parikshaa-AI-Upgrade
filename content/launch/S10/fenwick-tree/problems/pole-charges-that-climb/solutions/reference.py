import sys


def pole_charges(n, ops):
    # ops[k] is [1, l, r, a, d] or [2, i]. Return the answers of the type 2 messages.
    slope = [0] * (n + 1)
    base = [0] * (n + 1)

    def add(tree, at, value):
        while at <= n:
            tree[at] += value
            at += at & -at

    out = []
    for op in ops:
        if op[0] == 1:
            _, l, r, a, d = op
            add(slope, l, d)
            add(slope, r + 1, -d)
            add(base, l, a - d * l)
            add(base, r + 1, d * l - a)  # viz: order
        else:
            i = at = op[1]
            s = b = 0
            while at > 0:
                s += slope[at]
                b += base[at]
                at -= at & -at
            out.append(s * i + b)  # viz: ask
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, q = d[0], d[1]
    ops = []
    at = 2
    for _ in range(q):
        size = 5 if d[at] == 1 else 2
        ops.append(d[at:at + size])
        at += size
    print("\n".join(map(str, pole_charges(n, ops))))


main()
