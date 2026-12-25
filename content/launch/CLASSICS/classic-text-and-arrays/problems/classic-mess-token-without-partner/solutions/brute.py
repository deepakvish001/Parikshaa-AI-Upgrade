import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    pages = [[next(data) for _ in range(next(data))] for _ in range(next(data))]
    for _ in range(next(data)):
        page = pages[next(data) - 1]
        count = {}
        for v in page:
            count[v] = count.get(v, 0) + 1
        for v in page:
            if count[v] == 1:
                print(v)


main()
