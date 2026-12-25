import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = data[2:2 + n]
    ahead = [[] for _ in range(n)]
    for i in range(m):
        u, w = data[2 + n + 2 * i:4 + n + 2 * i]
        ahead[u - 1].append(w - 1)

    def closed(start):
        seen = {start}
        todo = [start]
        while todo:
            for w in ahead[todo.pop()]:
                if w not in seen:
                    seen.add(w)
                    todo.append(w)
        return seen

    groups = [closed(i) for i in range(n)]
    chosen = set()
    changed = True
    while changed:
        changed = False
        for g in groups:
            if sum(value[x] for x in g - chosen) > 0:
                chosen |= g
                changed = True
    base = sum(value[x] for x in chosen)
    print(*[base + sum(value[x] for x in g - chosen) for g in groups])


main()
