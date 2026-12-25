import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    m = n * d
    slot = [0] * m
    busy = set()
    i = 0
    while i < m:
        a, c = data[2 + 2 * i], data[3 + 2 * i]
        if slot[i]:
            busy.discard((0, a, slot[i]))
            busy.discard((1, c, slot[i]))
        s = slot[i] + 1
        while s <= d and ((0, a, s) in busy or (1, c, s) in busy):
            s += 1
        if s > d:
            slot[i] = 0
            i -= 1
            continue
        slot[i] = s
        busy.add((0, a, s))
        busy.add((1, c, s))
        i += 1
    print(*slot)


main()
