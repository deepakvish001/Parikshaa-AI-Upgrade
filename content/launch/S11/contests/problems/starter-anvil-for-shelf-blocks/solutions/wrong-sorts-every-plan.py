import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    w = data[2:2 + n]
    for i in range(q):
        l, r = data[2 + n + 2 * i], data[3 + n + 2 * i]
        need, before = 0, 0
        for value in sorted(w[l - 1:r]):
            need = max(need, value - before)
            before += value
        print(need)


main()
