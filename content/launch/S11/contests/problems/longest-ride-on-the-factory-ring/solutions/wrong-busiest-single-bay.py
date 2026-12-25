import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[1]), int(data[2])
    p = data[3:3 + n]
    count = {}
    for bay in p:
        count[bay] = count.get(bay, 0) + 1
    size = {}
    for bay, c in count.items():
        size[c] = size.get(c, 0) + 1
    top = max(size)
    for k in range(q):
        i, y = int(data[3 + n + 2 * k]) - 1, data[4 + n + 2 * k]
        for bay, d in ((p[i], -1), (y, 1)):
            c = count.get(bay, 0)
            if c:
                size[c] -= 1
            count[bay] = c + d
            if c + d:
                size[c + d] = size.get(c + d, 0) + 1
                top = max(top, c + d)
        p[i] = y
        while not size.get(top):
            top -= 1
        print(top - 1)


main()
