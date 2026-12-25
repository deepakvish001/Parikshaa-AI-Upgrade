import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x = data[0], data[1]
    sizes = data[2:]
    now = {0}
    boxes = 0
    while now:
        boxes += 1
        now = {a + s for a in now for s in sizes if a + s <= x}
        if x in now:
            print(boxes)
            return
    print(-1)


main()
