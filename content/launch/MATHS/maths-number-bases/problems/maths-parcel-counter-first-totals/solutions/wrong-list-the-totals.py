import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    mod = 1000000007
    for i in range(data[0]):
        b, c, k = data[1 + 3 * i:4 + 3 * i]
        total = 0
        for j in range(1, k + 1):
            value = 0
            worth = 1
            while j:
                value += (j % (c + 1)) * worth
                worth *= b
                j //= c + 1
            total = (total + value) % mod
        print(total)


main()
