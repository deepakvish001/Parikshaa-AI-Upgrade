import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m = data[at:at + 2]
        a = data[at + 2:at + 2 + n]
        at += 2 + n
        best = None
        for x in itertools.product(range(m), repeat=n):
            if all((a[i] + x[i] + x[i - 1]) % m == 0 for i in range(n)):
                if best is None or sum(x) < sum(best):
                    best = x
        print(-1 if best is None else " ".join(map(str, best)))


main()
