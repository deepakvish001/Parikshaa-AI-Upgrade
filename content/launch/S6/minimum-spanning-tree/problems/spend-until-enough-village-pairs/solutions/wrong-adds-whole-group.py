import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def repair_until(n, P, roads):
    # roads is a list of (u, v, c) in input order. Return (roads repaired, money), or None.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    pairs = done = spent = 0
    for u, v, c in sorted(roads, key=lambda r: r[2]):
        a, b = find(parent, u), find(parent, v)
        if a != b:  # viz: join
            pairs += (size[a] + size[b]) * (size[a] + size[b] - 1) // 2
            parent[a] = b
            size[b] += size[a]
            done += 1
            spent += c
            if pairs >= P:
                return done, spent
    return None


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, P = data[0], data[1], data[2]
    roads = [tuple(data[i:i + 3]) for i in range(3, 3 + 3 * m, 3)]
    answer = repair_until(n, P, roads)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
