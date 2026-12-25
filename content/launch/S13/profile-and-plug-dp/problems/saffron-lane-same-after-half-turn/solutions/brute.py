import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    grid = "".join(data[2:])
    n = r * c
    near = []
    for t in range(n):
        side = ((t - 1, t % c > 0), (t + 1, t % c < c - 1), (t - c, t >= c), (t + c, t < n - c))
        near.append([u for u, ok in side if ok and grid[u] != "#"])
    must = {t for t in range(n) if grid[t] == "*"}
    total = 0

    def walk(path, used):
        nonlocal total
        start, here = path[0], path[-1]
        for t in near[here]:
            if t == start:
                # count one direction only
                if len(path) > 2 and path[1] < here and must <= used:
                    ring = path + [start]
                    steps = {frozenset(pair) for pair in zip(ring, ring[1:])}
                    turned = {frozenset(n - 1 - x for x in pair) for pair in steps}
                    if steps == turned:
                        total += 1
            elif t > start and t not in used:
                walk(path + [t], used | {t})

    for start in range(n):
        if grid[start] != "#":
            walk([start], {start})
    print(total % 1000000007)


main()
