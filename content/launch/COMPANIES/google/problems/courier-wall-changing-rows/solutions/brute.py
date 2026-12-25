import sys


def main():
    data = sys.stdin.read().split()
    h, w, q = int(data[0]), int(data[1]), int(data[2])
    wall = data[3:3 + h]
    at = 3 + h
    for _ in range(q):
        if data[at] == "1":
            wall[int(data[at + 1]) - 1] = data[at + 2]
            at += 3
            continue
        l, r, c = int(data[at + 1]), int(data[at + 2]), int(data[at + 3]) - 1
        at += 4
        stuck = 0
        for i in range(l - 1, r):
            box = wall[i][c]
            if box == "X":
                stuck = i + 1
                break
            if box == "L" and c > 0:
                c -= 1
            elif box == "R" and c < w - 1:
                c += 1
        print(stuck, c + 1)


main()
