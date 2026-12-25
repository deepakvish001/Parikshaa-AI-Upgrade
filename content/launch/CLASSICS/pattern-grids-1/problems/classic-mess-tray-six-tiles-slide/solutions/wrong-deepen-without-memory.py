import sys


def main():
    start = "".join(sys.stdin.read().split())
    near = ((1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4))

    def reach(tray, left):
        if tray == "123450":
            return True
        if left == 0:
            return False
        z = tray.index("0")
        for y in near[z]:
            cells = list(tray)
            cells[z], cells[y] = cells[y], cells[z]
            if reach("".join(cells), left - 1):
                return True
        return False

    for limit in range(22):
        if reach(start, limit):
            print(limit)
            return
    print(-1)


main()
