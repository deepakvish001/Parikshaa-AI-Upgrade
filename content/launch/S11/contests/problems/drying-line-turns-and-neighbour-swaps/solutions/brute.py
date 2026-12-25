import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    line = list(range(1, n + 1))
    for k in range(q):
        kind, l, r = data[2 + 3 * k : 5 + 3 * k]
        if kind == 1:
            line[l - 1 : r] = line[l - 1 : r][::-1]
        elif kind == 2:
            for i in range(l - 1, r, 2):
                line[i], line[i + 1] = line[i + 1], line[i]
        else:
            total = 0
            for i in range(l - 1, r, 2):
                total += line[i]
            print(total)


main()
