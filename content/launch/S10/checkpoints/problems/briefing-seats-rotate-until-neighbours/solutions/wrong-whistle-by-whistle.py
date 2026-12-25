import sys


def main():
    data = sys.stdin.read().split()
    n, a, b = int(data[0]), int(data[1]), int(data[2])
    p = [0] + [int(x) for x in data[3:]]
    x, y = a, b
    t = 0
    while True:
        if abs(x - y) == 1:
            print(t)
            return
        x, y = p[x], p[y]
        t += 1
        if x == a and y == b:
            print(-1)
            return


main()
