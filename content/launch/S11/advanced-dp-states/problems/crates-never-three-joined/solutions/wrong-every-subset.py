import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    cells = [(r, c) for r in range(h) for c in range(w) if data[2 + r][c] == "."]
    near = []
    for r, c in cells:
        mask = 0
        for j, (x, y) in enumerate(cells):
            if abs(r - x) + abs(c - y) == 1:
                mask |= 1 << j
        near.append(mask)
    best, ways = -1, 0
    for pick in range(1 << len(cells)):
        size = bin(pick).count("1")
        if size < best:
            continue
        for i in range(len(cells)):
            if pick >> i & 1:
                both = pick & near[i]
                if both & (both - 1):
                    break
        else:
            if size > best:
                best, ways = size, 0
            ways += 1
    print(best, ways % 1000000007)


main()
