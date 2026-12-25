import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    pieces = [(1, n, True)]
    for _ in range(q):
        if next(data) == 1:
            l, r = next(data), next(data)
            cut = []
            for a, b, here in pieces:
                if a < l:
                    cut.append((a, min(b, l - 1), here))
                if max(a, l) <= min(b, r):
                    cut.append((max(a, l), min(b, r), not here))
                if b > r:
                    cut.append((max(a, r + 1), b, here))
            pieces = cut
            continue
        k, answer = next(data), -1
        for a, b, here in pieces:
            if here:
                if k <= b - a + 1:
                    answer = a + k - 1
                    break
                k -= b - a + 1
        print(answer)


main()
