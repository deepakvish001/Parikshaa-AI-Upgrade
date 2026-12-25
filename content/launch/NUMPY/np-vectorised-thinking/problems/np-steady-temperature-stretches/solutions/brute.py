import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        n, w, d = next(it), next(it), next(it)
        a = [next(it) for _ in range(n)]
        count, first = 0, -1
        for s in range(n - w + 1):
            part = a[s:s + w]
            if max(part) - min(part) <= d:
                count += 1
                if first == -1:
                    first = s + 1
        print(count, first)


main()
