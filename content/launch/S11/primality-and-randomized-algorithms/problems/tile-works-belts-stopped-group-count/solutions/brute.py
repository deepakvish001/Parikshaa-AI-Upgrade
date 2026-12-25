import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    ends = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    next_to = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(ends):
        next_to[u].append((v, i + 1))
        next_to[v].append((u, i + 1))
    at = 3 + 2 * m
    for _ in range(q):
        k = data[at]
        off = set(data[at + 1:at + 1 + k])
        at += k + 1
        seen = [False] * (n + 1)
        groups = 0
        for s in range(1, n + 1):
            if seen[s]:
                continue
            groups += 1
            seen[s] = True
            stack = [s]
            while stack:
                u = stack.pop()
                for v, belt in next_to[u]:
                    if not seen[v] and belt not in off:
                        seen[v] = True
                        stack.append(v)
        print(groups)


main()
