import sys


def worst_wait(floor):
    # floor is a list of n strings of . # G. Return the longest wait, or -1.
    n, m = len(floor), len(floor[0])
    cells = "".join(floor)
    dist = [-1] * (n * m)
    queue = [v for v in range(n * m) if cells[v] == "G"][:1]
    for v in queue:
        dist[v] = 0
    for v in queue:
        r, c = divmod(v, m)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            u = a * m + b
            if 0 <= a < n and 0 <= b < m and cells[u] != "#" and dist[u] < 0:
                dist[u] = dist[v] + 1  # viz: spread
                queue.append(u)
    worst = 0
    for v in range(n * m):
        if cells[v] == ".":
            if dist[v] < 0:
                return -1
            worst = max(worst, dist[v])
    return worst


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(worst_wait(data[2:2 + n]))


main()
