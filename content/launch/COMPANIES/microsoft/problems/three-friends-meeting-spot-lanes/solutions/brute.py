import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    speed = [int(x) for x in data[2:5]]
    grid = data[5:]
    big = 10**9
    all_d = []
    for k, name in enumerate("ABC"):
        d = [[big] * C for _ in range(R)]
        for r in range(R):
            for c in range(C):
                if grid[r][c] == name:
                    d[r][c] = 0
        changed = True
        while changed:
            changed = False
            for r in range(R):
                for c in range(C):
                    if grid[r][c] == "#" or (grid[r][c] == "-" and speed[k] > 1):
                        continue
                    for a, b in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                        if 0 <= a < R and 0 <= b < C and d[a][b] + 1 < d[r][c]:
                            d[r][c] = d[a][b] + 1
                            changed = True
        all_d.append(d)
    options = []
    for r in range(R):
        for c in range(C):
            steps = [all_d[k][r][c] for k in range(3)]
            if max(steps) < big:
                minutes = 0
                for k in range(3):
                    need = 0
                    while need * speed[k] < steps[k]:
                        need += 1
                    minutes = max(minutes, need)
                options.append((minutes, sum(steps), r + 1, c + 1))
    if not options:
        print(-1)
    else:
        best = min(options)
        print(best[0], best[2], best[3])


main()
