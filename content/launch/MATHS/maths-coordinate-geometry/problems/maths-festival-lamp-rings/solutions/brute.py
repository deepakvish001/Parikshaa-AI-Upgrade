import sys


def main():
    data = sys.stdin.read().split()
    n, q, cx, cy = (int(v) for v in data[:4])
    lamps = []
    for i in range(n):
        a, b, r = (int(v) for v in data[4 + 3 * i:7 + 3 * i])
        lamps.append(((a - cx) ** 2 + (b - cy) ** 2, r))
    for t in data[4 + 3 * n:]:
        R = int(t)
        inside = partly = 0
        for s, r in lamps:
            if R >= r and s <= (R - r) ** 2:
                inside += 1
            elif s <= (R + r) ** 2:
                partly += 1
        print(inside, partly)


main()
