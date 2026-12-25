import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    need = d[2:2 + n]
    for k in range(q):
        t, a, b = d[2 + n + 3 * k:5 + n + 3 * k]
        if t == 1:
            need[a - 1] = b
        else:
            left = b
            house = a - 1
            while house < n and need[house] <= left:
                left -= need[house]
                house += 1
            print(house)


main()
