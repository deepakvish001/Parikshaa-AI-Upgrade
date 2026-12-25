import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = data[2:]
    free = set()
    for i in range(rows):
        for j in range(cols):
            if grid[i][j] != "#":
                free.add((i, j))
            if grid[i][j] == "S":
                man = (i, j)
            if grid[i][j] == "B":
                crate = (i, j)
            if grid[i][j] == "T":
                goal = (i, j)
    best = {(man, crate): 0}
    changed = True
    while changed:
        changed = False
        for (man, crate), cost in list(best.items()):
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                to = (man[0] + di, man[1] + dj)
                if to not in free:
                    continue
                moved, price = crate, cost
                if to == crate:
                    moved = (crate[0] + di, crate[1] + dj)
                    price += 1
                    if moved not in free:
                        continue
                if price < best.get((to, moved), 10**9):
                    best[(to, moved)] = price
                    changed = True
    found = [cost for (_, crate), cost in best.items() if crate == goal]
    print(min(found) if found else -1)


main()
