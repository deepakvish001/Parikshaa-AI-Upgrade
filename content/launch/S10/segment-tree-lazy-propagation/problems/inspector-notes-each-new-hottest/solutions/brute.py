import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    temp = [next(data) for _ in range(n)]
    for _ in range(q):
        kind, l, r = next(data), next(data), next(data)
        if kind == 1:
            x = next(data)
            for i in range(l - 1, r):
                temp[i] += x
        else:
            hottest, noted = None, 0
            for i in range(l - 1, r):
                if hottest is None or temp[i] > hottest:
                    hottest = temp[i]
                    noted += 1
            print(noted)


main()
