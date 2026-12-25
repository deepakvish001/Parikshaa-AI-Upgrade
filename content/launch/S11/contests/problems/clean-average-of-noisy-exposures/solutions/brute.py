import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    for t in range(q):
        l, r, k = (int(x) for x in data[n + 2 + 3 * t:n + 5 + 3 * t])
        part = a[l - 1:r]
        half = (len(part) + 1) // 2 - 1
        m = sorted(part)[half]
        d = sorted(abs(x - m) for x in part)[half]
        kept = [x for x in part if abs(x - m) <= k * d]
        print(len(kept), sum(kept))


main()
