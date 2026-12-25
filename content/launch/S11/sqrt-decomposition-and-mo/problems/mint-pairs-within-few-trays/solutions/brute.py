import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, D = next(data), next(data), next(data)
    mint = [next(data) for _ in range(n)]
    for _ in range(q):
        a, b = next(data), next(data)
        total = 0
        for i in range(n):
            if mint[i] == a:
                for j in range(i + 1, min(n, i + D + 1)):
                    if mint[j] == b:
                        total += 1
        print(total)


main()
