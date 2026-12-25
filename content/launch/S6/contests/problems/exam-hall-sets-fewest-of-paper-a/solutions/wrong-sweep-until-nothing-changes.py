import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    end = 3 + 3 * m
    rules = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(3, end, 3)]
    fixed = [-1] * (n + 1)
    for i in range(k):
        fixed[int(data[end + 2 * i])] = 0 if data[end + 2 * i + 1] == "A" else 1
    side = [-1] * (n + 1)
    root = [0] * (n + 1)
    linked = set()
    for u, v, w in rules:
        linked.add(u)
        linked.add(v)
    for start in range(1, n + 1):
        if side[start] >= 0:
            continue
        side[start] = 0
        root[start] = start
        changed = start in linked
        while changed:
            changed = False
            for u, v, w in rules:
                if side[u] >= 0 and side[v] < 0:
                    side[v], root[v], changed = side[u] ^ w, root[u], True
                elif side[v] >= 0 and side[u] < 0:
                    side[u], root[u], changed = side[v] ^ w, root[v], True
    for u, v, w in rules:
        if side[u] ^ side[v] != w:
            print(-1)
            return
    size, flips = {}, {}
    for x in range(1, n + 1):
        size.setdefault(root[x], [0, 0])[side[x]] += 1
        if fixed[x] >= 0:
            flips.setdefault(root[x], set()).add(side[x] ^ fixed[x])
    total = 0
    for r, s in size.items():
        f = flips.get(r, set())
        if len(f) > 1:
            print(-1)
            return
        total += s[f.pop()] if f else min(s)
    print(total)


main()
