import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:]]
    memo = [dict() for _ in range(n + 1)]
    for i in range(n, 0, -1):
        for ban in range(0, k + 1):
            values = []
            for d in range(1, k + 1):
                if d != ban and i + d <= n:
                    values.append(a[i + d] - memo[i + d][d])
            memo[i][ban] = max(values) if values else 0
    print(memo[1][0])


main()
