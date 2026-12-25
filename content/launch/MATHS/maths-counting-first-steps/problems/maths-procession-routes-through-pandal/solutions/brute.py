import sys


def walk(i, j, seen, h, w, p, q):
    seen = seen or (i == p and j == q)
    if i == h and j == w:
        return 1 if seen else 0
    total = 0
    if i < h:
        total += walk(i + 1, j, seen, h, w, p, q)
    if j < w:
        total += walk(i, j + 1, seen, h, w, p, q)
    return total


def main():
    h, w, p, q = [int(x) for x in sys.stdin.read().split()]
    print(walk(0, 0, False, h, w, p, q) % 1000000007)


main()
