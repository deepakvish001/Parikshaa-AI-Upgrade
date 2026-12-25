import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r, k = next(data), next(data), next(data)
        odd = set()
        for y in year[l - 1:r]:
            if y in odd:
                odd.remove(y)
            else:
                odd.add(y)
        ordered = sorted(odd)
        print(ordered[k - 1] if k <= len(ordered) else -1)


main()
