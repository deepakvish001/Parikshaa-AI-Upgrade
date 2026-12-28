import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        rows, cols, level = data[at:at + 3]
        at += 3
        photo = [data[at + r * cols:at + (r + 1) * cols] for r in range(rows)]
        at += rows * cols
        name = {(r, c): r * cols + c for r in range(rows) for c in range(cols) if photo[r][c] >= level}
        moved = True
        while moved:
            moved = False
            for r, c in name:
                low = min(name.get((r + i, c + j), rows * cols) for i in (-1, 0, 1) for j in (-1, 0, 1))
                if low < name[r, c]:
                    name[r, c] = low
                    moved = True
        lamps = {}
        for spot, k in name.items():
            lamps.setdefault(k, []).append(spot)
        if not lamps:
            print("0 0 %.6f %.6f" % (-1, -1))
            continue
        k = min(lamps, key=lambda q: (-len(lamps[q]), q))
        light = sum(photo[r][c] for r, c in lamps[k])
        row = sum(photo[r][c] * r for r, c in lamps[k]) / light
        col = sum(photo[r][c] * c for r, c in lamps[k]) / light
        print("%d %d %.6f %.6f" % (len(lamps), len(lamps[k]), row, col))


main()
