import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            load[a - 1] = b
            continue
        capacity, used, moved = a, [False] * n, True
        while moved:
            moved = False
            for i in range(n):
                if not used[i] and load[i] <= capacity:
                    used[i] = moved = True
                    capacity += load[i]
        print(capacity, sum(used))


main()
