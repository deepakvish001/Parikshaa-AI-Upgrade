import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    start = "".join(data[2:2 + r])
    goal = "0" * (r * c)
    seen = {start}
    level = [start]
    presses = 0
    while level:
        if goal in seen:
            print(presses)
            return
        following = []
        for board in level:
            for y in range(r):
                for x in range(c):
                    cells = list(board)
                    for a, b in ((y, x), (y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                        if 0 <= a < r and 0 <= b < c:
                            cells[a * c + b] = "1" if cells[a * c + b] == "0" else "0"
                    new = "".join(cells)
                    if new not in seen:
                        seen.add(new)
                        following.append(new)
        level = following
        presses += 1
    print(-1)


main()
