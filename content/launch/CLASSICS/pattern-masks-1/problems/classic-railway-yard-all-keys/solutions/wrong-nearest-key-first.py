import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    grid = data[2:2 + r]
    c = len(grid[0])
    at = None
    total = 0
    for y in range(r):
        for x in range(c):
            if grid[y][x] == "@":
                at = (y, x)
            if "a" <= grid[y][x] <= "f":
                total += 1
    held = set()
    steps = 0
    while len(held) < total:
        dist = {at: 0}
        order = [at]
        found = None
        for y, x in order:
            ch = grid[y][x]
            if "a" <= ch <= "f" and ch not in held:
                found = (y, x)
                break
            for a, b in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= a < r and 0 <= b < c and (a, b) not in dist:
                    nxt = grid[a][b]
                    if nxt == "#" or ("A" <= nxt <= "F" and nxt.lower() not in held):
                        continue
                    dist[(a, b)] = dist[(y, x)] + 1
                    order.append((a, b))
        if found is None:
            print(-1)
            return
        steps += dist[found]
        at = found
        held.add(grid[at[0]][at[1]])
    print(steps)


main()
