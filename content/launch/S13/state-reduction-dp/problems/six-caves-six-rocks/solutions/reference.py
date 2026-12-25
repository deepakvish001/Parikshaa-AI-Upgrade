import sys


def keep_halves(n, kind, worth, near):
    # last[a]: the best five neighbours of a, of five different kinds
    last = [[] for _ in range(n + 1)]
    for b in sorted(range(1, n + 1), key=lambda i: -worth[i]):
        k = kind[b]
        for a in near[b]:
            row = last[a]
            if len(row) < 5 and k != kind[a] and all(kind[x] != k for x in row):
                row.append(b)
    halves = [[] for _ in range(n + 1)]
    for u in range(1, n + 1):
        ku, options = kind[u], []
        for a in near[u]:
            if kind[a] != ku:
                w = worth[a]
                for b in last[a]:
                    if kind[b] != ku:
                        options.append((((w + worth[b]) << 15 | a) << 15) | b)
        options.sort(reverse=True)
        used, pairs, kept = {}, set(), halves[u]
        for code in options:
            ka, kb = kind[code >> 15 & 32767], kind[code & 32767]
            if used.get(ka, 0) == 4 or used.get(kb, 0) == 4 or (ka, kb) in pairs:
                continue
            pairs.add((ka, kb))
            pairs.add((kb, ka))
            used[ka] = used.get(ka, 0) + 1
            used[kb] = used.get(kb, 0) + 1
            kept.append((code >> 30, ka, kb))
            if len(kept) == 13:
                break
    return halves


def join(first, second, ku, kv, two, best):
    # improve best with two halves that fit; two is the worth of the middle caves
    if ku == kv or not second:
        return best
    for w, a, b in first:
        w += two
        if w + second[0][0] <= best:
            break
        if a == kv or b == kv:
            continue
        for x, c, d in second:
            if w + x <= best:
                break
            if c != ku and d != ku and c != a and c != b and d != a and d != b:
                best = w + x
                break
    return best


def best_tour(n, kind, worth, tunnels):
    # kind[i] and worth[i] for i = 1..n, tunnels is a list of pairs. Return the best total or -1.
    near = [[] for _ in range(n + 1)]
    for u, v in tunnels:
        near[u].append(v)
        near[v].append(u)
    halves = keep_halves(n, kind, worth, near)
    best = -1
    for u, v in tunnels:
        best = join(halves[u], halves[v], kind[u], kind[v], worth[u] + worth[v], best)  # viz: middle
    return best


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n, m = data[:2]
    kind = [0] + data[2:2 + n]
    worth = [0] + data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    print(best_tour(n, kind, worth, list(zip(rest[::2], rest[1::2]))))


main()
