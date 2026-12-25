import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    k, q = next(it), next(it)
    stores = []
    for _ in range(k):
        n, s = next(it), next(it)
        stores.append(list(range(s, s + n)))
    out = []

    def line(i):
        a = stores[i]
        return f"{len(a)} {a[0]} {a[-1]} {k}"

    for _ in range(q):
        kind, i = next(it), next(it) - 1
        if kind == 3:
            p, v = next(it), next(it)
            if p < len(stores[i]):
                stores[i][p] = v
        elif kind == 5:
            p = next(it)
            out.append(str(stores[i][p] if p < len(stores[i]) else -1))
        else:
            j = next(it) - 1
            if kind == 1:
                stores[i] = stores[j][:]
                out.append(line(i))
            elif kind == 2:
                stores[i], stores[j] = stores[j], stores[i]
                out.append(line(i))
            else:
                out.append("no " + line(i))
    for a in stores:
        out.append(f"{len(a)} {sum(a)}")
    print("\n".join(out))


main()
