import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t = data[1:1 + n]
    c = data[1 + n:1 + 2 * n]
    friends = [[] for _ in range(n)]
    rest = data[1 + 2 * n:]
    for a, b in zip(rest[::2], rest[1::2]):
        friends[a - 1].append(b - 1)
        friends[b - 1].append(a - 1)
    best = sum(c)
    for mask in range(1 << n):
        cost = sum(c[i] for i in range(n) if mask >> i & 1)
        if cost >= best:
            continue
        done = [mask >> i & 1 for i in range(n)]
        changed = True
        while changed:
            changed = False
            for v in range(n):
                if not done[v] and sum(done[u] for u in friends[v]) >= t[v]:
                    done[v] = 1
                    changed = True
        if all(done):
            best = cost
    print(best)


main()
