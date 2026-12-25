import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b, c, d = data[:5]
    v = data[5:]
    best = -1
    for mask in range(1 << n):
        bits = [mask >> i & 1 for i in range(n)]
        ok = True
        start = 0
        for i in range(1, n + 1):
            if i == n or bits[i] != bits[start]:
                length = i - start
                low, high = (a, b) if bits[start] else (c, d)
                if not low <= length <= high:
                    ok = False
                start = i
        if ok:
            best = max(best, sum(x for x, z in zip(v, bits) if z))
    print(best)


main()
