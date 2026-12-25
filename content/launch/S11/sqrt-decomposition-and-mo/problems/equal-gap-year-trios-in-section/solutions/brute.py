import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r, d = next(data), next(data), next(data)
        seen = set(year[l - 1:r])
        print(sum(1 for a in seen if a + d in seen and a + 2 * d in seen))


main()
