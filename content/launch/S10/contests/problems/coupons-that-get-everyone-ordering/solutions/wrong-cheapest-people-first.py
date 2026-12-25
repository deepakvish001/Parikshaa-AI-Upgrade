import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = [0] + data[1:1 + n]
    c = [0] + data[1 + n:1 + 2 * n]
    friends = [[] for _ in range(n + 1)]
    rest = data[1 + 2 * n:]
    for a, b in zip(rest[::2], rest[1::2]):
        friends[a].append(b)
        friends[b].append(a)
    got = [0] * (n + 1)
    done = [False] * (n + 1)

    def spread(start):
        stack = [start]
        done[start] = True
        while stack:
            v = stack.pop()
            for u in friends[v]:
                got[u] += 1
                if not done[u] and got[u] >= t[u]:
                    done[u] = True
                    stack.append(u)

    for v in range(1, n + 1):
        if not done[v] and t[v] == 0:
            spread(v)
    total = 0
    for v in sorted(range(1, n + 1), key=lambda i: (c[i], i)):
        if not done[v]:
            total += c[v]
            spread(v)
    print(total)


main()
