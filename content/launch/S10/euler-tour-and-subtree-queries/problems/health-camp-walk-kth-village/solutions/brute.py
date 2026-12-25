import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[int(data[v])].append(v)
    closed = [False] * (n + 1)
    at = n + 1
    for _ in range(q):
        kind, x = int(data[at]), int(data[at + 1])
        at += 2
        if kind == 1:
            closed[x] = not closed[x]
        else:
            walk, todo = [], [1]
            while todo:
                v = todo.pop()
                walk.append(v)
                for c in sorted(kids[v], reverse=True):
                    if not closed[c]:
                        todo.append(c)
            print(walk[x - 1] if x <= len(walk) else -1)


main()
