import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    rating = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    rest = data[max(2, 2 * n):]
    for t in range(q):
        u, v, w = map(int, rest[3 * t:3 * t + 3])
        up = [u]
        while up[-1] != 1:
            up.append(parent[up[-1]])
        down = [v]
        while down[-1] not in up:
            down.append(parent[down[-1]])
        top = down.pop()
        route = up[:up.index(top) + 1] + down[::-1]
        at = u
        for nxt in route[1:]:
            child = at if parent[at] == nxt else nxt
            if rating[child] < w:
                break
            at = nxt
        print(at)


main()
