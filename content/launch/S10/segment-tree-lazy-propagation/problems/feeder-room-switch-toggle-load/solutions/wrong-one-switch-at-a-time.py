import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    on = [next(data) for _ in range(n)]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1:
            for i in range(l - 1, r):
                on[i] = 1 - on[i]
        else:
            total = 0
            for i in range(l - 1, r):
                if on[i]:
                    total += load[i]
            print(total)


main()
