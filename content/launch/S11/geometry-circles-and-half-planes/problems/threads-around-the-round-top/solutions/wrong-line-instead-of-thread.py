import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, radius = data[0], data[1]
    nails = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for i in range(n):
        px, py = nails[i]
        for j in range(i):
            qx, qy = nails[j]
            length = (qx - px) ** 2 + (qy - py) ** 2
            total += (px * qy - py * qx) ** 2 >= radius * radius * length
    print(total)


main()
