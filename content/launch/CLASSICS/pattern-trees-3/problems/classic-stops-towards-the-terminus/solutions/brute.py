import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    up = [0] + [int(x) for x in data[2:n + 2]]
    for i in range(q):
        at = int(data[n + 2 + 2 * i])
        k = int(data[n + 3 + 2 * i])
        while k > 0 and at != 0:
            at = up[at]
            k -= 1
        print(at if at else -1)


main()
