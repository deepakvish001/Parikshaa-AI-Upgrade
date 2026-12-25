import sys


def main():
    data = sys.stdin.read().split()
    R, C, t = int(data[0]), int(data[1]), int(data[2])
    g = data[3:]
    step = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    jump, made = [], []
    for r in range(R):
        for c in range(C):
            for d in range(4):
                for side in range(2):
                    y, x = r + step[d][0], c + step[d][1]
                    if y < 0 or x < 0 or y >= R or x >= C or g[y][x] == "#":
                        nd = (d + 1) % 4 if side == 0 else (d - 1) % 4
                        jump.append(((r * C + c) * 4 + nd) * 2 + (1 - side))
                        made.append(1)
                    else:
                        ns = 1 - side if g[y][x] == "*" else side
                        jump.append(((y * C + x) * 4 + d) * 2 + ns)
                        made.append(0)
    at = ("".join(g).index("S") * 4 + 1) * 2
    turns = 0
    while t:
        if t % 2:
            turns += made[at]
            at = jump[at]
        t //= 2
        if t:
            made = [m + made[j] for m, j in zip(made, jump)]
            jump = [jump[j] for j in jump]
    cell = at // 8
    print(cell // C + 1, cell % C + 1, "NESW"[at // 2 % 4], turns)


main()
