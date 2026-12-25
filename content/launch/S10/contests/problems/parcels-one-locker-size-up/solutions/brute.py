import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    p = data[1:1 + k]
    c = data[1 + k:1 + 2 * k]
    best = None
    for mask in range(1 << k):
        lost = 0
        used = set()
        for i in range(k):
            if mask >> i & 1:
                used.add(i)
                if i + 1 < k:
                    used.add(i + 1)
            else:
                lost += p[i]
        value = lost + sum(c[j] for j in used)
        if best is None or value < best:
            best = value
    print(best)


main()
