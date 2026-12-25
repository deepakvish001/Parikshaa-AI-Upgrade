import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        w, h, ax, ay, bx, by = data[1 + 6 * i:7 + 6 * i]
        count = 0
        for x in range(w + 1):
            for y in range(h + 1):
                if abs(x - ax) + abs(y - ay) == abs(x - bx) + abs(y - by):
                    count += 1
        print(count)


main()
