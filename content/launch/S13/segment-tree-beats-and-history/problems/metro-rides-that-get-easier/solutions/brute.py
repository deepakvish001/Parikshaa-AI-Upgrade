import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    for j in range(q):
        l, r = data[2 + n + 2 * j], data[3 + n + 2 * j]
        rides = 0
        for i in range(l - 1, r):
            for k in range(i + 1, r):
                part = a[i:k + 1]
                if a[i] == max(part) and a[k] == min(part):
                    rides += 1
        print(rides)


main()
