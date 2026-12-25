import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    value = [0] + [int(x) for x in data[2:n + 2]]
    up = [0, 0] + [int(x) for x in data[n + 2:]]
    onward = set(up[2:])
    stays = [False] * (n + 1)
    for end in range(1, n + 1):
        if end in onward:
            continue
        route = []
        at = end
        while at:
            route.append(at)
            at = up[at]
        if sum(value[v] for v in route) >= limit:
            for v in route:
                stays[v] = True
    kept = [v for v in range(1, n + 1) if stays[v]]
    print(len(kept))
    if kept:
        print(*kept)


main()
