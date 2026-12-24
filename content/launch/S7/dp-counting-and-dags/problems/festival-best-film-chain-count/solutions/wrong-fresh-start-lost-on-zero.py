import sys


def best_plans(s, a, b):
    # film i has score s[i - 1]; b[j] can follow a[j]. Return (best value, number of plans mod 1000000007).
    mod = 1000000007
    n = len(s)
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in zip(a, b):
        out[u].append(v)
        waiting[v] += 1
    before = [0] * (n + 1)
    ways = [1] * (n + 1)
    queue = [u for u in range(1, n + 1) if waiting[u] == 0]
    for u in queue:
        total = before[u] + s[u - 1]
        for v in out[u]:
            if total > before[v] or (total == 0 and before[v] == 0 and ways[v] == 1):
                before[v] = total
                ways[v] = ways[u]
            elif total == before[v]:
                ways[v] = (ways[v] + ways[u]) % mod
            waiting[v] -= 1  # viz: link
            if waiting[v] == 0:
                queue.append(v)
    best = max(before[u] + s[u - 1] for u in range(1, n + 1))
    count = sum(ways[u] for u in range(1, n + 1) if before[u] + s[u - 1] == best)
    return best, count % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + n:]
    print(*best_plans(data[2:2 + n], rest[0:2 * m:2], rest[1:2 * m:2]))


main()
