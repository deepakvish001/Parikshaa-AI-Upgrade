import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v = next(data), next(data)
        near[u].append(v)
        near[v].append(u)

    def walk(at, end, mid, seen, passed):
        if at == end:
            return passed
        for to in near[at]:
            if to not in seen:
                seen.add(to)
                found = walk(to, end, mid, seen, passed or to == mid)
                seen.remove(to)
                if found:
                    return True
        return False

    for _ in range(q):
        a, b, c = next(data), next(data), next(data)
        out = ""
        for mid, x, y in ((a, b, c), (b, a, c), (c, a, b)):
            out += "1" if walk(x, y, mid, {x}, False) else "0"
        print(out)


main()
