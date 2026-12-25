import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, size = data[0], data[1]
    left = data[2:]
    for _ in range(n):
        small = big = -1
        for i in range(n):
            if left[i] > 0:
                if small < 0 or left[i] < left[small]:
                    small = i
                if big < 0 or left[i] > left[big]:
                    big = i
        x = min(left[small], size)
        left[small] -= x
        left[big] -= size - x
        print(small + 1, x, big + 1)


main()
