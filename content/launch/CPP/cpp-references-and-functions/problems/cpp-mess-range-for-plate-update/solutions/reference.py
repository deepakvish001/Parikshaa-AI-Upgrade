import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    plates = data[2:2 + n]
    p = 2 + n
    for _ in range(q):
        kind, x = data[p], data[p + 1]
        p += 2
        if kind == 1:
            plates = [v + x for v in plates]
            print(sum(plates))
        elif kind == 2:
            plates = [min(v, x) for v in plates]
            print(sum(plates))
        else:
            print(sum(v - x for v in plates if v > x))
    print(*plates)


main()
