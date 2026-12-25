import sys


def main():
    import sys
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, k, cap = next(data), next(data), next(data)
        total = [next(data) for _ in range(n)]
        med = [next(data) for _ in range(k)]
        qty = [next(data) for _ in range(k)]
        for m, x in zip(med, qty):
            total[m] += x
        low = [i for i in range(n) if total[i] < 0]
        high = [i for i in range(n) if total[i] > cap]
        print(*[min(max(v, 0), cap) for v in total])
        print(len(low), *low)
        print(len(high), *high)


main()
