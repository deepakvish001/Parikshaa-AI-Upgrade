import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, s = data[0], data[1], data[2]
    can = {s}
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = data[3 + 2 * i], data[4 + 2 * i]
            if (a in can) != (b in can):
                can.update((a, b))
                changed = True
    rest = [c for c in range(1, n + 1) if c not in can]
    print(len(rest))
    if rest:
        print(*rest)


main()
