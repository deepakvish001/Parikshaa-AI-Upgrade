import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    h = data[2:2 + n]
    for j in range(q):
        l, r = data[2 + n + 2 * j:4 + n + 2 * j]
        need = gained = 0
        for x in sorted(h[l - 1:r]):
            need = max(need, x - gained)
            gained += x
        print(need)


main()
