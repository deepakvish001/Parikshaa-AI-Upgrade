import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, reach = int(data[0]), int(data[1])
    if n > 12:
        raise SystemExit("too large for the brute")
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        adj[u].append(v)
        adj[v].append(u)
    answers = []
    for root in range(1, n + 1):
        chain = {root: [root]}
        todo = [root]
        while todo:
            at = todo.pop()
            for to in adj[at]:
                if to not in chain:
                    chain[to] = [to] + chain[at]
                    todo.append(to)
        helpers = [set(chain[v][: reach + 1]) for v in range(1, n + 1)]
        others = [v for v in range(1, n + 1) if v != root]
        for size in range(n):
            if any(all(h & (set(group) | {root}) for h in helpers) for group in combinations(others, size)):
                answers.append(size)
                break
    print(*answers)


main()
