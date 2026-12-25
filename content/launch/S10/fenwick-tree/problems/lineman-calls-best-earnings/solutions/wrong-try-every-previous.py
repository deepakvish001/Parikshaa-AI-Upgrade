import sys


def main():
    data = sys.stdin.read().split()
    n, u, d = int(data[0]), int(data[1]), int(data[2])
    done = []
    for i in range(n):
        x, w = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        best = 0
        for y, value in done:
            if y <= x:
                got = value - u * (x - y)
            else:
                got = value - d * (y - x)
            if got > best:
                best = got
        done.append((x, best + w))
    print(max(0, max(v for _, v in done)))


main()
