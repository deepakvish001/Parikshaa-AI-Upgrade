import sys


def number(name):
    h = 0
    for letter in name:
        h = (37 * h + "abcdefghijklmnopqrstuvwxyz".index(letter) + 1) % 10007
    return h


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        T, N, n, k = map(int, read().split())
        seen = read().split()
        names = read().split()
        basket = [int(x) for x in read().split()]
        qty = [int(x) for x in read().split()]
        for b in range(n):
            boxes = [0] * k
            common = 0
            for i in range(N):
                if basket[i] == b:
                    h = number(names[i])
                    if (h // k) % 2 == 0:
                        boxes[h % k] += qty[i]
                    else:
                        boxes[h % k] -= qty[i]
                    common += seen.count(names[i])
            print(" ".join(["%.6f" % v for v in boxes] + ["%.6f" % (common / T)]))


main()
