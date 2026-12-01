import sys

out = []
DR = {"U": -1, "D": 1, "L": 0, "R": 0}
DC = {"U": 0, "D": 0, "L": -1, "R": 1}


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    r, c = int(data[2]) - 1, int(data[3]) - 1
    grid = [data[4 + i].decode() for i in range(n)]
    cmds = data[4 + n].decode()

    def can_enter(nr, nc):
        # Edge first, then pot: grid[nr][nc] is read only once (nr, nc) is inside.
        return 0 <= nr < n and 0 <= nc < m and grid[nr][nc] == "."

    painted = bytearray(n * m)  # 1 flag per tile: the painted SET, not a counter
    painted[r * m + c] = 1  # rule: the start tile is painted before any command
    count = 1
    for ch in cmds:
        nr, nc = r + DR[ch], c + DC[ch]
        if can_enter(nr, nc):
            r, c = nr, nc
            if not painted[r * m + c]:
                painted[r * m + c] = 1
                count += 1
        row, col = r + 1, c + 1                                                # viz: move
    out.append(str(count))
    out.append(f"{r + 1} {c + 1}")                                             # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
