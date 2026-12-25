import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r = next(data), next(data)
        have = {}
        for y in year[l - 1:r]:
            have[y] = have.get(y, 0) + 1
        best = 0
        for place, c in enumerate(sorted(have.values(), reverse=True), 1):
            if c >= place:
                best = place
        print(best)


main()
