import sys


def best_gap(fort, s):
    # fort is a list of strings. Return the largest gap of a walk of at most s steps, or -1.
    r, c = len(fort), len(fort[0])
    grid = "".join(fort)
    n = r * c
    near = []
    for u in range(n):
        i, j = divmod(u, c)
        near.append([v for v, ok in ((u - c, i > 0), (u + c, i < r - 1), (u - 1, j > 0), (u + 1, j < c - 1)) if ok])
    gap = [-1] * n
    queue = [u for u in range(n) if grid[u] == "G"]
    for u in queue:
        gap[u] = 0
    for u in queue:
        for v in near[u]:
            if gap[v] < 0:
                gap[v] = gap[u] + 1  # viz: spread
                queue.append(v)

    def fits(g):
        if gap[0] < g:
            return False
        d = [-1] * n
        d[0] = 0
        todo = [0]
        for u in todo:
            for v in near[u]:
                if d[v] < 0 and gap[v] >= g and grid[v] != "#":
                    d[v] = d[u] + 1
                    todo.append(v)
        return 0 <= d[n - 1] and (s >= r + c - 2)

    low, high = -1, r + c
    while high - low > 1:
        mid = (low + high) // 2
        if fits(mid):
            low = mid
        else:
            high = mid
    return low


def main():
    data = sys.stdin.read().split()
    r, s = int(data[0]), int(data[2])
    print(best_gap(data[3:3 + r], s))


main()
