import sys


def digits(v):
    return sum(map(int, str(v)))


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        k, m = data[1 + 2 * i], data[2 + 2 * i]
        if k % 9:
            print(-1)
            continue
        x = 0
        while m:
            x += 1
            if digits(x + k) == digits(x):
                m -= 1
        print(x)


main()
