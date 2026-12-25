import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sockets = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:2 * n + 1]
    tonnes = [0, 0] + data[2 * n + 1:]
    never = -10 ** 15
    kids = [0] * (n + 1)
    for v in range(2, n + 1):
        kids[up[v]] += 1

    def join(a, b, extra):
        out = [never] * min(k + 1, len(a) + len(b) - 1 + (extra is not None))
        plus = 0 if extra is None else 1
        for i, x in enumerate(a):
            if x < 0:
                continue
            for j, y in enumerate(b):
                if y >= 0 and i + j + plus < len(out):
                    out[i + j + plus] = max(out[i + j + plus], x + y + (extra or 0))
        return out

    def larger(a, b):
        if len(a) < len(b):
            a, b = b, a
        return [max(x, b[i]) if i < len(b) else x for i, x in enumerate(a)]

    # table[v][u]: best sums by number of belts when u sockets of v are in use
    table = [[[0]] for _ in range(n + 1)]
    for v in range(n, 1, -1):
        mine = table[v]
        whole = mine[0]
        for row in mine[1:]:
            whole = larger(whole, row)
        held = None
        for row in mine[:sockets[v]]:
            held = row if held is None else larger(held, row)
        table[v] = None
        p = up[v]
        old = table[p]
        new = [join(row, whole, None) for row in old]
        if held is not None:
            for u, row in enumerate(old):
                if u < sockets[p]:
                    got = join(row, held, tonnes[v])
                    if u + 1 < len(new):
                        new[u + 1] = larger(new[u + 1], got)
                    else:
                        new.append(got)
        table[p] = new
    best = -1
    for row in table[1]:
        if len(row) > k:
            best = max(best, row[k])
    print(best)


main()
