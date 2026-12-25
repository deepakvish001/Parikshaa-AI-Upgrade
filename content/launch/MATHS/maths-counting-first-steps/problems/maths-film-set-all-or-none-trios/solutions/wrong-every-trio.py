import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    known = set()
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        known.add((a, b))
        known.add((b, a))
    total = 0
    for x in range(1, n + 1):
        for y in range(x + 1, n + 1):
            for z in range(y + 1, n + 1):
                links = ((x, y) in known) + ((y, z) in known) + ((x, z) in known)
                if links == 0 or links == 3:
                    total += 1
    print(total)


main()
