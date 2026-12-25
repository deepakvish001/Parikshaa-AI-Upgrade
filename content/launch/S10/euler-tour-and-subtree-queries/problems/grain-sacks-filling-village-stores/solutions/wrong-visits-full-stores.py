import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v])].append(v)
    cap = [0] + [int(x) for x in data[n + 1 : 2 * n + 1]]
    have = [0] * (n + 1)
    at = 2 * n + 1
    for _ in range(q):
        kind, v = int(data[at]), int(data[at + 1])
        at += 2
        if kind == 1:
            left = int(data[at])
            at += 1
            todo = [v]
            while todo and left:
                u = todo.pop()
                give = min(left, cap[u] - have[u])
                have[u] += give
                left -= give
                todo.extend(sorted(kids[u], reverse=True))
        elif kind == 2:
            total, todo = 0, [v]
            while todo:
                u = todo.pop()
                total += have[u]
                todo.extend(kids[u])
            print(total)
        else:
            have[v] = 0


main()
