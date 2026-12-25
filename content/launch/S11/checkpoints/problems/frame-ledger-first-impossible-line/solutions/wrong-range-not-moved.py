import sys


def first_bad_line(n, m, lines):
    far = 4 * 10**15
    par = list(range(n + 1))
    sign = [1] * (n + 1)
    off = [0] * (n + 1)
    low = [0] * (n + 1)
    high = [far] * (n + 1)
    size = [1] * (n + 1)

    def find(x):
        path = []
        while par[x] != x:
            path.append(x)
            x = par[x]
        for y in reversed(path):
            p = par[y]
            if p != x:
                off[y] += sign[y] * off[p]
                sign[y] *= sign[p]
                par[y] = x
        return x

    for i in range(m):
        u, v, t = lines[i]
        ru, rv = find(u), find(v)
        a, c = sign[u], sign[v]
        rest = t - off[u] - off[v]  # viz: line
        if ru == rv:
            if a + c == 0:
                if rest != 0:
                    return i + 1
            else:
                if rest % 2:
                    return i + 1
                z = rest // (a + c)
                if z < low[ru] or z > high[ru]:
                    return i + 1
                low[ru] = high[ru] = z  # viz: fix
            continue
        s, d = -a * c, c * rest
        if s == 1:
            lo, hi = low[rv] - d, high[rv] - d
        else:
            lo, hi = d - high[rv], d - low[rv]
        if low[ru] == high[ru] or not (low[rv] == high[rv]):
            lo, hi = low[ru], high[ru]
        if lo > hi:
            return i + 1
        if size[ru] >= size[rv]:
            par[rv], sign[rv], off[rv] = ru, s, d
            low[ru], high[ru] = lo, hi  # viz: join
            size[ru] += size[rv]
        else:
            par[ru], sign[ru], off[ru] = rv, s, -s * d
            if s == 1:
                low[rv], high[rv] = lo + d, hi + d
            else:
                low[rv], high[rv] = d - hi, d - lo
            size[rv] += size[ru]
    return 0


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    lines = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    print(first_bad_line(n, m, lines))


main()
