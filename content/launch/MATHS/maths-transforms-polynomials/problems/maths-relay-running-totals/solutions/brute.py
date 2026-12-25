import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    points = data[2:k + 3]
    mod = 998244353
    for i in range(q):
        l, r = data[k + 3 + 2 * i], data[k + 4 + 2 * i]
        board = total = 0
        for x in range(l, r + 1):
            value = 0
            for a in range(1, k + 2):
                top = points[a - 1]
                bottom = 1
                for b in range(1, k + 2):
                    if a != b:
                        top = top * (x - b) % mod
                        bottom = bottom * (a - b) % mod
                value = (value + top * pow(bottom, mod - 2, mod)) % mod
            board += value
            total += board
        print(total % mod)


main()
