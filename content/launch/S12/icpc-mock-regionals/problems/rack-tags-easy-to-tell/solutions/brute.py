import sys


def main():
    data = sys.stdin.read().split()
    n, q, d = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    out = []
    for k in range(q):
        l, r = int(data[3 + n + 2 * k]), int(data[4 + n + 2 * k])
        part = a[l - 1:r]
        total = 0
        for i, x in enumerate(part):
            if all(i == j or abs(x - y) > d for j, y in enumerate(part)):
                total += 1
        out.append(total)
    print(*out)


main()
