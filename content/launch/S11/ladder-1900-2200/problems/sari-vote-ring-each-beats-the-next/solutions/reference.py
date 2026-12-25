import sys


def winning_ring(n, beat):
    # beat[i][j] == "1" means sari i+1 beat sari j+1. Return the ring (1-based) or [].
    ring = [0]
    inside = [False] * n
    inside[0] = True
    wins = [1 if beat[v][0] == "1" else 0 for v in range(n)]
    lost = [1 if beat[0][v] == "1" else 0 for v in range(n)]

    def add(v, pos):
        ring.insert(pos, v)
        inside[v] = True
        for u in range(n):
            if beat[u][v] == "1":
                wins[u] += 1
            elif u != v:
                lost[u] += 1

    while len(ring) < n:
        mixed = -1
        for v in range(n):
            if not inside[v] and wins[v] and lost[v]:
                mixed = v
                break
        if mixed >= 0:
            size = len(ring)
            for i in range(size):
                if beat[ring[i]][mixed] == "1" and beat[mixed][ring[(i + 1) % size]] == "1":
                    add(mixed, i + 1)  # viz: one
                    break
            continue
        above = [v for v in range(n) if not inside[v] and wins[v]]
        below = [v for v in range(n) if not inside[v] and lost[v]]
        pair = next(((b, a) for b in below for a in above if beat[b][a] == "1"), None)
        if pair is None:
            return []
        add(pair[0], 1)  # viz: two
        add(pair[1], 2)
    return [v + 1 for v in ring]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = data[1:]
    ring = winning_ring(n, beat)
    if ring:
        print(*ring)
    else:
        print(-1)


main()
