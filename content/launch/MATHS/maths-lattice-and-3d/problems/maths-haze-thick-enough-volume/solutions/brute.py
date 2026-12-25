import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[0], data[1]
    boxes = [data[2 + 6 * i:8 + 6 * i] for i in range(n)]
    cuts = []
    for axis in range(3):
        cuts.append(sorted({b[axis] for b in boxes} | {b[axis + 3] for b in boxes}))
    total = 0
    for a, b in zip(cuts[0], cuts[0][1:]):
        for c, d in zip(cuts[1], cuts[1][1:]):
            for e, f in zip(cuts[2], cuts[2][1:]):
                cover = 0
                for x1, y1, z1, x2, y2, z2 in boxes:
                    if x1 <= a and b <= x2 and y1 <= c and d <= y2 and z1 <= e and f <= z2:
                        cover += 1
                if cover >= k:
                    total += (b - a) * (d - c) * (f - e)
    print(total)


main()
