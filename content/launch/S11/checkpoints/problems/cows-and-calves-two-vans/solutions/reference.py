import sys


def split_ways(w, a, b):
    # pair j is animals a[j] and b[j] (0-based). Return (ways, smallest difference).
    n = len(w)
    reach = w[:]
    for u, v in zip(a, b):
        if w[v] > reach[u]:
            reach[u] = w[v]
        if w[u] > reach[v]:
            reach[v] = w[u]
    order = sorted(range(n), key=w.__getitem__)
    ways, best, top = 0, -1, 0
    for k in range(n - 1):
        top = max(top, reach[order[k]])
        good = w[order[k + 1]] > top  # viz: cut
        if good:
            ways += 1
            diff = abs(2 * (k + 1) - n)
            if best < 0 or diff < best:
                best = diff
    return ways, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = data[2:2 + n]
    a = [x - 1 for x in data[2 + n::2]]
    b = [x - 1 for x in data[3 + n::2]]
    print(*split_ways(w, a, b))


main()
