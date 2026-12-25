import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    ax, ay, bx, by, n = data[:5]
    side = []
    for i in range(n):
        px, py = data[5 + 2 * i], data[6 + 2 * i]
        c = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
        side.append(1 if c > 0 else -1 if c < 0 else 0)
    total = 0
    for i in range(n):
        if side[i] == 0:
            continue
        before = [s for s in side[:i] if s != 0]
        if before and before[-1] != side[i]:
            total += 1
    print(total)


main()
