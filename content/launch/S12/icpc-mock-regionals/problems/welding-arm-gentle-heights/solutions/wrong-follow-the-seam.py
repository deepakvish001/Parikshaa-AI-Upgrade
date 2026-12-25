import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    U, D, a = data[1], data[2], data[3:]
    b, error = a[0], 0
    for x in a[1:]:
        b = min(max(x, b - D), b + U)
        error += abs(x - b)
    print(error)


main()
