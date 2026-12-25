import sys


def main():
    data = sys.stdin.read().split()
    p, n = int(data[0]), int(data[1])
    meters = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    for x in range(1, p):
        if all(pow(x, k, p) == v for k, v in meters):
            print(x)
            return
    print(-1)


main()
