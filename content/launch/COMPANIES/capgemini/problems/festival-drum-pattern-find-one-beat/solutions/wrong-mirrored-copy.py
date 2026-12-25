import sys


def beat(k, m):
    if k == 1:
        return 1
    half = 1 << (k - 2)
    if m <= half:
        return beat(k - 1, half + 1 - m)  # viz: left
    if m == half + 1:
        return k  # viz: middle
    return beat(k - 1, 2 * half + 1 - m)  # viz: right


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for q in range(t):
        print(beat(int(data[1 + 2 * q]), int(data[2 + 2 * q])))


main()
