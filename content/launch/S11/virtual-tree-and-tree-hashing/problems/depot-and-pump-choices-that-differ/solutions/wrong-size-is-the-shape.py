import sys


def count_choices(n, tracks):
    # tracks: pairs (a, b). Return the number of really different (depot, pump) choices.
    full = (1 << 64) - 1

    def mix(x):
        return x
        x = (x + 0x9E3779B97F4A7C15) & full
        x = ((x ^ (x >> 30)) * 0xBF58476D1CE4E5B9) & full
        x = ((x ^ (x >> 27)) * 0x94D049BB133111EB) & full
        return x ^ (x >> 31)

    adj = [[] for _ in range(n + 1)]
    for a, b in tracks:
        adj[a].append(b)
        adj[b].append(a)
    above, order = [0] * (n + 1), [1]
    for v in order:
        for u in adj[v]:
            if u != above[v]:
                above[u] = v
                order.append(u)
    down, down_places = [0] * (n + 1), [0] * (n + 1)
    for v in reversed(order):
        code, distinct = 1, {}
        for c in adj[v]:
            if c != above[v]:
                code += mix(down[c])
                distinct[down[c]] = down_places[c]
        down[v] = code & full
        down_places[v] = 1 + sum(distinct.values())
    up, up_places = [0] * (n + 1), [0] * (n + 1)
    depots = {}
    for v in order:
        around = [(down[c], down_places[c]) for c in adj[v] if c != above[v]]
        if v != 1:
            around.append((up[v], up_places[v]))
        whole, total, times = 1, 0, {}
        for code, places in around:
            whole += mix(code)
            if code not in times:
                total += places
                times[code] = 0
            times[code] += 1
        whole &= full
        depots[whole] = total
        for c in adj[v]:
            if c != above[v]:
                up[c] = (whole - mix(down[c])) & full
                up_places[c] = 1 + total - (down_places[c] if times[down[c]] == 1 else 0)  # viz: turn
    return sum(depots.values())


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n = next(data)
    tracks = [(next(data), next(data)) for _ in range(n - 1)]
    print(count_choices(n, tracks))


main()
