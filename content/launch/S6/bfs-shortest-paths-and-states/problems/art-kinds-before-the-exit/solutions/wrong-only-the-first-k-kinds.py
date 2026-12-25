import sys


def fewest_doors(n, doors, kind, k):
    # doors is a list of pairs; kind[i] is the art of room i (0 = none). Return the fewest doors, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in doors:
        adj[a].append(b)
        adj[b].append(a)
    bit = [(1 << x - 1) if x else 0 for x in kind]
    d = [-1] * ((n + 1) * 256)
    start = 256 + bit[1]
    d[start] = 0
    queue = [start]
    for state in queue:
        u, seen = divmod(state, 256)
        if u == n and seen % (1 << k) == (1 << k) - 1:
            return d[state]
        for v in adj[u]:
            nxt = v * 256 + (seen | bit[v])
            if d[nxt] < 0:
                d[nxt] = d[state] + 1  # viz: door
                queue.append(nxt)
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    kind = [0] + data[3:3 + n]
    rest = data[3 + n:]
    doors = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(fewest_doors(n, doors, kind, k))


main()
