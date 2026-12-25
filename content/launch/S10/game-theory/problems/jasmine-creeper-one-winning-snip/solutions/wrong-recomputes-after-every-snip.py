import sys


def winning_snips(n, p):
    # p[v] is the parent of joint v (v >= 2). Return (count, smallest joint).
    good = []
    for cut in range(2, n + 1):
        gone = [False] * (n + 1)
        value = [0] * (n + 1)
        gone[cut] = True
        for v in range(cut + 1, n + 1):
            gone[v] = gone[p[v]]
        for v in range(n, 1, -1):
            if not gone[v]:
                value[p[v]] ^= value[v] + 1
        if value[1] == 0:
            good.append(cut)
    return len(good), min(good, default=0)
    g = [0] * (n + 1)
    for v in range(n, 1, -1):
        g[p[v]] ^= g[v] + 1
    want = [-1] * (n + 1)
    want[1] = 0 if g[1] else -1
    count, first = 0, 0
    for v in range(2, n + 1):
        u = p[v]
        if want[u] < 0:  # viz: joint
            continue
        branch = g[u] ^ (g[v] + 1) ^ want[u]
        if branch == 0:
            count += 1
            first = first or v
        want[v] = branch - 1
    return count, first


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*winning_snips(data[0], [0, 0] + data[1:]))


main()
