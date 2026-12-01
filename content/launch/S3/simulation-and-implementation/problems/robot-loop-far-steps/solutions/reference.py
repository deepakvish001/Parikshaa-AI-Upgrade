import sys

# Checklist: step t runs letter s[(t - 1) % m]; the robot starts on (0, 0); the string repeats
# forever. State: px[i], py[i] = the cell after the first i letters (i = 0..m), and the shift
# (dx, dy) of 1 full pass. After k steps the robot made k // m full passes and k % m more letters.
# For the dock: time t = j * m + i (0 <= i < m) puts the robot on (px[i] + j*dx, py[i] + j*dy).
out = []


def loops_to(ox, oy, dx, dy):
    # The number of full passes j >= 0 with j * (dx, dy) == (ox, oy), or -1 if there is none.
    if dx == 0 and dy == 0:
        return 0 if ox == 0 and oy == 0 else -1
    if dx != 0:
        if ox % dx != 0:
            return -1
        j = ox // dx
        return j if j >= 0 and oy == j * dy else -1
    if ox != 0 or oy % dy != 0:
        return -1
    j = oy // dy
    return j if j >= 0 else -1


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    s = data[2].decode()
    px = [0] * (m + 1)
    py = [0] * (m + 1)
    x = y = 0
    for i, c in enumerate(s):
        if c == "U":
            y += 1
        elif c == "D":
            y -= 1
        elif c == "R":
            x += 1
        else:
            x -= 1
        px[i + 1] = x
        py[i + 1] = y
    dx, dy = px[m], py[m]
    for idx in range(q):
        k = int(data[3 + idx])
        loops, r = k // m, k % m
        out.append(f"{loops * dx + px[r]} {loops * dy + py[r]}")    # viz: where
    tx, ty = int(data[3 + q]), int(data[4 + q])
    best = -1
    for i in range(m):
        j = loops_to(tx - px[i], ty - py[i], dx, dy)
        t = j * m + i if j >= 0 else -1                              # viz: dock
        if t != -1 and (best == -1 or t < best):
            best = t
    out.append(str(best))
    sys.stdout.write("\n".join(out) + "\n")


main()
