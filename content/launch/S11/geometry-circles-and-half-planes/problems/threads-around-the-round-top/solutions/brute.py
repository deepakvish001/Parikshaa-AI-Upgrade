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
            dx, dy = qx - px, qy - py
            along = -(px * dx + py * dy)
            length = dx * dx + dy * dy
            if along <= 0 or along >= length:
                total += 1
            elif (px * qy - py * qx) ** 2 >= radius * radius * length:
                total += 1
    print(total)


main()
