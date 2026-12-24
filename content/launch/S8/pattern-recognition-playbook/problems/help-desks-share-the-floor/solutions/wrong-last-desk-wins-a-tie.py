import sys


def busiest_desk(grid):
    r, c = len(grid), len(grid[0])
    wide = c + 2
    cells = "#" * wide + "".join("#" + row + "#" for row in grid) + "#" * wide
    owner = [0] * len(cells)
    dist = [0] * len(cells)
    queue = []
    for i, ch in enumerate(cells):
        if ch == "D":
            queue.append(i)
            owner[i] = len(queue)
    desks = len(queue)
    for at in queue:
        number = owner[at]  # viz: take
        for nxt in (at - wide, at - 1, at + 1, at + wide):
            if owner[nxt] == 0 and cells[nxt] == ".":
                owner[nxt] = number
                dist[nxt] = dist[at] + 1
                queue.append(nxt)
            elif cells[nxt] == "." and dist[nxt] == dist[at] + 1:
                owner[nxt] = number
    count = [0] * (desks + 1)
    for at in queue:
        count[owner[at]] += 1
    top = max(count)
    return count.index(top), top


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(*busiest_desk(data[2:2 + r]))


main()
