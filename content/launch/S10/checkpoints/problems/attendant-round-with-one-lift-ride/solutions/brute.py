import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        near[u].append(v)
        near[v].append(u)
    goal = 0
    for w in data[2 * n:]:
        goal |= 1 << w
    out = []
    for s in range(1, n + 1):
        layer = [(s, 1 << s, False)]
        seen = set()
        steps = 0
        while True:
            after = []
            found = False
            while layer:
                state = layer.pop()
                if state in seen:
                    continue
                seen.add(state)
                at, been, used = state
                if been & goal == goal:
                    found = True
                    break
                for w in near[at]:
                    after.append((w, been | 1 << w, used))
                if not used:
                    for w in range(1, n + 1):
                        if been >> w & 1:
                            layer.append((w, been, True))
            if found:
                break
            layer = after
            steps += 1
        out.append(steps)
    print(*out)


main()
