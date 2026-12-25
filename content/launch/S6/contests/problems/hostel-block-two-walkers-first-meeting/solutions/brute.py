import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]

    def path(x, y):
        left, right = [x], [y]
        while x != y:
            if x > y:
                x = parent[x]
                left.append(x)
            else:
                y = parent[y]
                right.append(y)
        return left + right[::-1][1:]

    def places(route, start):
        seen = {}
        for i, u in enumerate(route):
            seen[2 * start + 2 * i] = (u, u)
            if i + 1 < len(route):
                v = route[i + 1]
                seen[2 * start + 2 * i + 1] = (min(u, v), max(u, v))
        return seen

    for j in range(q):
        a, b, s, c, d, t = rest[6 * j:6 * j + 6]
        first = places(path(a, b), s)
        second = places(path(c, d), t)
        hits = [when for when, where in second.items() if first.get(when) == where]
        print(min(hits) if hits else -1)


main()
