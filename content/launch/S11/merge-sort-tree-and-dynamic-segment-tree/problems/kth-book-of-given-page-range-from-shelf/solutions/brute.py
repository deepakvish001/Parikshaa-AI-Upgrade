import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    pages = [next(data) for _ in range(n)]
    last = 0
    for _ in range(q):
        e, k, x, y = next(data), next(data), next(data), next(data)
        answer = -1
        for i in range((e ^ last) - 1, n):
            if x <= pages[i] <= y:
                k -= 1
                if k == 0:
                    answer = i + 1
                    break
        print(answer)
        last = max(answer, 0)


main()
