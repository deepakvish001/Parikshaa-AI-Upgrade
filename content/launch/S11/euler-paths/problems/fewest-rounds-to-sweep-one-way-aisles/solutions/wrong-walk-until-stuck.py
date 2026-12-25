import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    out = [[] for _ in range(n + 1)]
    extra = [0] * (n + 1)
    for i in range(m):
        a, b = next(data), next(data)
        out[a].append((b, i + 1))
        extra[a] += 1
        extra[b] -= 1
    at = [0] * (n + 1)
    rounds = []

    def walk_from(x):
        walk = []
        while at[x] < len(out[x]):
            y, i = out[x][at[x]]
            at[x] += 1
            walk.append(i)
            x = y
        if walk:
            rounds.append(walk)

    for x in range(1, n + 1):
        for _ in range(extra[x]):
            walk_from(x)
    for x in range(1, n + 1):
        while at[x] < len(out[x]):
            walk_from(x)
    print(len(rounds))
    for walk in rounds:
        print(len(walk), *walk)


main()
