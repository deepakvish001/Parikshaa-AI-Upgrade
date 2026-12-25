import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        f, c = next(data), next(data)
        bags = [[next(data) for _ in range(c)] for _ in range(f)]
        rate = [[next(data) for _ in range(c)] for _ in range(f)]
        fields = [0] * f
        crops = [0] * c
        for i in range(f):
            for j in range(c):
                money = bags[i][j] * rate[i][j]
                fields[i] += money
                crops[j] += money
        print(*fields)
        print(*crops)


main()
