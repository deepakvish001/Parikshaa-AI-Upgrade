import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    boss = [0, 0] + [next(d) for _ in range(n - 1)]
    flights = [0] + [next(d) for _ in range(n)]
    on = [False] * (n + 1)
    covered = [False] * (n + 1)
    for _ in range(q):
        kind, v = next(d), next(d)
        if kind == 1:
            on[v] = not on[v]
            below = [False] * (n + 1)
            for i in range(1, n + 1):
                below[i] = i == v or below[boss[i]]
                if below[i]:
                    covered[i] = on[v]
        else:
            flights[v] = next(d)
        print(sum(flights[i] for i in range(1, n + 1) if covered[i]))


main()
