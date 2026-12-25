import sys


def main():
    data = sys.stdin.read().split()
    R, C, t = int(data[0]), int(data[1]), int(data[2])
    g = data[3:]
    for i in range(R):
        if "S" in g[i]:
            r, c = i, g[i].index("S")
    face, side, turns = "E", "right", 0
    step = {"N": (-1, 0), "E": (0, 1), "S": (1, 0), "W": (0, -1)}
    order = "NESW"
    for _ in range(t):
        nr, nc = r + step[face][0], c + step[face][1]
        if not (0 <= nr < R and 0 <= nc < C) or g[nr][nc] == "#":
            face = order[(order.index(face) + (1 if side == "right" else 3)) % 4]
            side = "left" if side == "right" else "right"
            turns += 1
        else:
            r, c = nr, nc
            if g[r][c] == "*":
                side = "left" if side == "right" else "right"
    print(r + 1, c + 1, face, turns)


main()
