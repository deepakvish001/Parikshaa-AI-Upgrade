import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    links = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    big = 10**18
    even = [big] * (n + 1)
    odd = [big] * (n + 1)
    even[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w in links:
            for a, b in ((u, v), (v, u)):
                if even[a] + w < odd[b]:
                    odd[b] = even[a] + w
                    changed = True
                if odd[a] + w < even[b]:
                    even[b] = odd[a] + w
                    changed = True
    print(*[x if x < big else -1 for x in even[1:]])


main()
