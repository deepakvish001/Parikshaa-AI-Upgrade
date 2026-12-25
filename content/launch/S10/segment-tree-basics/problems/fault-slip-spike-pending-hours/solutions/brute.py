import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    slot = data[2:2 + n]
    rest = data[2 + n:]
    for j in range(q):
        t, x, y = rest[3 * j:3 * j + 3]
        if t == 1:
            slot[x - 1] = y
            continue
        pile = []
        for v in slot[x - 1:y]:
            if v > 0:
                pile.append(v)
            else:
                for _ in range(min(-v, len(pile))):
                    pile.pop()
        print(sum(pile))


main()
