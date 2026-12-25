import sys


LIMIT = 100000


def farthest_pair(a):
    top = max(a)
    primes = [[] for _ in range(top + 1)]
    for p in range(2, top + 1):
        if not primes[p]:
            for q in range(p, top + 1, p):
                primes[q].append(p)
    split = {}
    for x in set(a):
        plus, minus = [1], []
        for p in primes[x]:
            plus, minus = plus + [d * p for d in minus], minus + [d * p for d in plus]
        split[x] = (plus, minus)
    count = [0] * (top + 1)
    get = count.__getitem__

    def change(x, delta):
        for part in split[x]:
            for d in part:
                count[d] += delta

    n = len(a)
    for x in a:
        change(x, 1)
    best, start, low = 0, 0, 0
    for i in range(n):
        need = i + best + 1  # viz: at
        while low < need and low < n:
            change(a[low], -1)
            low += 1
        plus, minus = split[a[i]]
        if i > 0 and low < n - 1:
            for k in range(low, n - 1):
                change(a[k], -1)
            low = n - 1
        while low < n and sum(map(get, plus)) > sum(map(get, minus)):
            best, start = best + 1, i + 1  # viz: grow
            change(a[low], -1)
            low += 1
    return best, start


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    best, start = farthest_pair(a)
    if best == 0:
        print(-1)
    else:
        print(best, start)


main()
