import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    grid = data[2:2 + r]
    c = len(grid[0])
    place = {}
    for y in range(r):
        for x in range(c):
            if grid[y][x] != "#":
                place[grid[y][x]] = (y, x)
    keys = sorted(ch for ch in place if "a" <= ch <= "f")

    def walk(start, goal, held):
        dist = {start: 0}
        order = [start]
        for y, x in order:
            if (y, x) == goal:
                return dist[(y, x)]
            for a, b in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= a < r and 0 <= b < c and (a, b) not in dist:
                    ch = grid[a][b]
                    if ch == "#" or ("A" <= ch <= "F" and ch.lower() not in held):
                        continue
                    dist[(a, b)] = dist[(y, x)] + 1
                    order.append((a, b))
        return None

    best = [None]

    def go(at, held, total):
        if len(held) == len(keys):
            if best[0] is None or total < best[0]:
                best[0] = total
            return
        for key in keys:
            if key in held:
                continue
            d = walk(at, place[key], held)
            if d is not None:
                go(place[key], held | {key}, total + d)

    go(place["@"], frozenset(), 0)
    print(-1 if best[0] is None else best[0])


main()
