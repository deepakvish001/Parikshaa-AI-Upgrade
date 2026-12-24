import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    register = [int(x) for x in data[2:n + 2]]
    for k in range(q):
        a, b = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        low, high = min(a, b), max(a, b)
        for x in register:
            if low <= x <= high:
                print(x)
                break


main()
