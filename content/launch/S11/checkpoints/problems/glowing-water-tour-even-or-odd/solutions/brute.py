import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    near = [[] for _ in range(n + 1)]
    at = 3
    for _ in range(m):
        u, v, w = data[at], data[at + 1], data[at + 2]
        at += 3
        near[u].append((v, w))
        near[v].append((u, w))
    for _ in range(q):
        a, b, p = data[at], data[at + 1], data[at + 2]
        at += 3
        seen = {(a, 0, 0)}
        todo = [(a, 0, 0)]
        while todo:
            x, side, glow = todo.pop()
            for y, w in near[x]:
                state = (y, side ^ 1, glow ^ w)
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
        print(max((g for x, s, g in seen if x == b and s == p), default=-1))


main()
