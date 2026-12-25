import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    count = [0] * (n + 1)
    out = []
    for i in range(n * d):
        a = data[2 + 2 * i]
        count[a] += 1
        out.append(count[a])
    print(*out)


main()
