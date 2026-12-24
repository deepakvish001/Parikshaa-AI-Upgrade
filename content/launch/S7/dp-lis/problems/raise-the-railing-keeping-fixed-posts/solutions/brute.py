import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, g = data[0], data[1]
    a = data[2:n + 2]
    f = data[n + 2:]
    best = -1
    for mask in range(1 << n):
        if any(f[i] and not mask >> i & 1 for i in range(n)):
            continue
        kept = [i for i in range(n) if mask >> i & 1]
        if all(a[j] - a[i] >= (j - i) * g for i, j in zip(kept, kept[1:])):
            if best < 0 or n - len(kept) < best:
                best = n - len(kept)
    print(best)


main()
