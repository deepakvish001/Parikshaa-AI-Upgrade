import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = [(data[2 * i + 1] - data[2 * i + 2], data[2 * i + 1] + data[2 * i + 2]) for i in range(n)]
    count = 0
    for i in range(n):
        alone = True
        for j in range(n):
            if i != j and max(r[i][0], r[j][0]) <= min(r[i][1], r[j][1]):
                alone = False
                break
        count += alone
    print(count)


main()
