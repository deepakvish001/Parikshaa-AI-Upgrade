import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    start = tuple(int(x) for x in data[2:2 + m])
    goal = sorted(int(x) for x in data[2 + m:2 + 2 * m])
    seen = {start: None}
    queue = deque([start])
    while queue:
        state = queue.popleft()
        if sorted(state) == goal:
            break
        for i in range(m):
            for j in range(m):
                if i == j:
                    continue
                nxt = list(state)
                nxt[i] = (nxt[i] + 1) % n
                nxt[j] = (nxt[j] - 1) % n
                nxt = tuple(nxt)
                if nxt not in seen:
                    seen[nxt] = (state, i, j)
                    queue.append(nxt)
    else:
        print(-1)
        return
    walk = [0] * m
    while seen[state] is not None:
        state, i, j = seen[state]
        walk[i] += 1
        walk[j] -= 1
    total = sum(x for x in walk if x > 0)
    lines = []
    while any(walk):
        i = next(x for x in range(m) if walk[x] > 0)
        j = next(x for x in range(m) if walk[x] < 0)
        s = min(walk[i], -walk[j])
        walk[i] -= s
        walk[j] += s
        lines.append((i + 1, j + 1, s))
    print(total, len(lines))
    for line in lines:
        print(*line)


main()
