import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p, q, m = data[0], data[1], data[2]
    red = data[3:3 + p] + data[3 + 2 * p:3 + 2 * p + q]
    blue = data[3 + p:3 + 2 * p] + data[3 + 2 * p + q:3 + 2 * p + 2 * q]
    rest = data[3 + 2 * p + 2 * q:]
    near = [[] for _ in range(p + q)]
    for k in range(m):
        x, y, fine = rest[3 * k] - 1, p + rest[3 * k + 1] - 1, rest[3 * k + 2]
        near[x].append((y, fine))
        near[y].append((x, fine))
    colour = [1 if blue[i] < red[i] else 0 for i in range(p + q)]

    def price(i, col):
        return (blue[i] if col else red[i]) + sum(f for y, f in near[i] if colour[y] == col)

    changed = True
    while changed:
        changed = False
        for i in range(p + q):
            if price(i, 1 - colour[i]) < price(i, colour[i]):
                colour[i] = 1 - colour[i]
                changed = True
    total = sum(blue[i] if colour[i] else red[i] for i in range(p + q))
    total += sum(f for x in range(p) for y, f in near[x] if colour[x] == colour[y])
    print(total)


main()
