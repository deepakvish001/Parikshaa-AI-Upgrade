import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, k = next(data), next(data), next(data)
    reading = [next(data) for _ in range(n)]
    live = [True] * n
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            live[a - 1] = not live[a - 1]
        elif t == 2:
            reading[a - 1] = b
        else:
            seen = total = 0
            for i in range(a - 1, b):
                if live[i]:
                    seen += 1
                    if seen % k == 0:
                        total += reading[i]
            print(total)


main()
