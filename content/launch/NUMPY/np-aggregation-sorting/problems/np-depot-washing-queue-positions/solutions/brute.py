import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n = next(data)
        km = [next(data) for _ in range(n)]
        back = [next(data) for _ in range(n)]
        keys = [(-km[i], back[i], i) for i in range(n)]
        line = []
        for i in range(n):
            mine = keys[i]
            line.append(1 + sum(1 for other in keys if other < mine))
        print(*line)


main()
