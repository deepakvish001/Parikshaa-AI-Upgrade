import sys


def best_voyages(n, lanes):
    # lanes holds (u, v, gold). Return (total, legs, count), or None.
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v, g in lanes:
        out[u].append((v, g))
        waiting[v] += 1
    best = [None] * (n + 1)
    ways = [0] * (n + 1)
    best[1] = (0, 0)
    ways[1] = 1
    ready = [p for p in range(1, n + 1) if waiting[p] == 0]
    while ready:
        at = ready.pop()
        for v, g in out[at]:
            if best[at] is not None:
                key = (best[at][0] + g, best[at][1] - 1)
                if best[v] is None or key > best[v]:
                    best[v] = key
                    ways[v] = ways[at]
                elif key == best[v]:
                    ways[v] = (ways[v] + ways[at]) % 1000000007
            waiting[v] -= 1  # viz: lane
            if waiting[v] == 0:
                ready.append(v)
    if best[n] is None:
        return None
    return best[n][0], -best[n][1], ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    answer = best_voyages(n, lanes)
    if answer is None:
        print("NO")
    else:
        print(*answer)


main()
