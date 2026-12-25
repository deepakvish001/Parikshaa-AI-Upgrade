import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    one = [next(data) for _ in range(n)]
    two = [next(data) for _ in range(n)]
    for _ in range(q):
        kind = next(data)
        c = next(data) if kind in (1, 3) else 0
        l, r = next(data), next(data)
        x = next(data) if kind == 1 else 0
        span = range(l - 1, r)
        if kind == 4:
            print(max(one[i] for i in span), max(two[i] for i in span), max(one[i] + two[i] for i in span))
            continue
        for i in span:
            if kind == 1 and c == 1:
                one[i] += x
            elif kind == 1:
                two[i] += x
            elif kind == 2:
                one[i], two[i] = two[i], one[i]
            elif c == 1:
                one[i] = two[i]
            else:
                two[i] = one[i]


main()
