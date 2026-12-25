import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    i = 1
    for _ in range(data[0]):
        n = data[i]
        i += 1
        train = [(data[i + 2 * j], data[i + 2 * j + 1]) for j in range(n)]
        i += 2 * n
        if n == 0:
            print("0 none")
            continue
        places = [(n + 1) // 2, n // 2 + 1]
        best = max(places, key=lambda p: (train[p - 1][1], -p))
        print(n, best, train[best - 1][0], train[best - 1][1])


main()
