import sys


def main():
    data = sys.stdin.read().split()
    r, c, k = int(data[0]), int(data[1]), int(data[2])
    notes = [(int(data[3 + 3 * i]) - 1, int(data[4 + 3 * i]) - 1 + r, int(data[5 + 3 * i])) for i in range(k)]
    best = -1
    for mask in range(1 << (r + c)):
        if all(((mask >> a) ^ (mask >> b)) & 1 == w for a, b, w in notes):
            pressed = bin(mask).count("1")
            if best < 0 or pressed < best:
                best = pressed
    print(best)


main()
