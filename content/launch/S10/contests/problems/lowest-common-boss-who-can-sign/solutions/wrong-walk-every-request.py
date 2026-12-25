import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    limit = [0] + [next(data) for _ in range(n)]
    boss = [0, 0] + [next(data) for _ in range(n - 1)]
    for _ in range(q):
        a, b, x = next(data), next(data), next(data)
        chain = set()
        while a:
            chain.add(a)
            a = boss[a]
        while b not in chain:
            b = boss[b]
        while b and limit[b] < x:
            b = boss[b]
        print(b if b else -1)


main()
