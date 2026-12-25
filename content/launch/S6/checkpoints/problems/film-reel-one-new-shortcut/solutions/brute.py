import sys


def solve(n, roads):
    far = float("inf")
    dist = [far] * (n + 1)
    dist[1] = 0
    changed = True
    while changed:
        changed = False
        for a, b, t in roads:
            if dist[a] + t < dist[b]:
                dist[b] = dist[a] + t
                changed = True
            if dist[b] + t < dist[a]:
                dist[a] = dist[b] + t
                changed = True
    return dist[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    edges = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m + k)]
    best, pick = solve(n, edges[:m]), 0
    for i in range(k):
        time = solve(n, edges[:m] + [edges[m + i]])
        if time < best:
            best, pick = time, i + 1
    print(-1 if best == float("inf") else best, pick)


main()
