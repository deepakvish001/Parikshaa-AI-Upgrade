import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, s, p, k = [next(data) for _ in range(4)]
        at, way, second, seen = s, 1, 0, 0
        while True:
            if at == p:
                seen += 1
                if seen == k:
                    break
            if n > 1:
                if at == n:
                    way = -1
                elif at == 1:
                    way = 1
                at += way
            second += 1
        print(second)


main()
