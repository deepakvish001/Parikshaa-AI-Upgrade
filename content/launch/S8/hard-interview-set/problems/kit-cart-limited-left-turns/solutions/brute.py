import sys


def main():
    data = sys.stdin.read().split()
    R, C, K = int(data[0]), int(data[1]), int(data[2])
    g = data[3:]
    step = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    start = [(r, c) for r in range(R) for c in range(C) if g[r][c] == "S"][0]

    def move(r, c, d, used):
        y, x = r + step[d][0], c + step[d][1]
        if 0 <= y < R and 0 <= x < C and g[y][x] != "#":
            return (y, x, d, used)

    now = {move(start[0], start[1], d, 0) for d in range(4)} - {None}
    for t in range(1, R * C * 4 * (K + 1) + 1):
        if any(g[r][c] == "T" for r, c, _, _ in now):
            print(t)
            return
        after = set()
        for r, c, d, used in now:
            after.add(move(r, c, d, used))
            after.add(move(r, c, (d + 1) % 4, used))
            if used < K:
                after.add(move(r, c, (d + 3) % 4, used + 1))
        now = after - {None}
        if not now:
            break
    print(-1)


main()
