import sys
from collections import deque


def split_halls(n, a, b, edges):
    # Return a string of n letters "A" / "B".
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u - 1].append(v - 1)
        adj[v - 1].append(u - 1)
    limit = [a, b]
    hall = [0] * n
    same = [len(x) for x in adj]
    changed = True
    while changed:
        changed = False
        for i in range(n):
            if sum(1 for u in adj[i] if hall[u] == hall[i]) > limit[hall[i]][i]:
                hall[i] = 1 - hall[i]
                changed = True
                break
    queue = deque()
    while queue:
        v = queue.popleft()  # viz: take
        old = hall[v]
        if same[v] <= limit[old][v]:
            continue
        hall[v] = 1 - old
        same[v] = len(adj[v]) - same[v]
        for u in adj[v]:
            if hall[u] == old:
                same[u] -= 1
            else:
                same[u] += 1
                if same[u] > limit[hall[u]][u]:
                    queue.append(u)
    return "".join("AB"[h] for h in hall)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    edges = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(split_halls(n, a, b, edges))


main()
