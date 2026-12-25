import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    adj = [[] for _ in range(n + 1)]
    for i in range(3, 3 + 2 * m, 2):
        a, b = data[i], data[i + 1]
        adj[a].append(b)
        adj[b].append(a)

    def side(start, gone):
        seen = {start}
        todo = [start]
        for x in todo:
            for y in adj[x]:
                if y != gone and y not in seen:
                    seen.add(y)
                    todo.append(y)
        return seen

    for k in range(3 + 2 * m, len(data), 2):
        s, t = data[k], data[k + 1]
        us = set(range(1, n + 1))
        vs = set(range(1, n + 1))
        blocked = False
        for c in range(1, n + 1):
            if c == s or c == t:
                continue
            left = side(s, c)
            if t not in left:
                blocked = True
                us &= left
                vs &= side(t, c)
        print(len(us) * len(vs) if blocked else 0)


main()
