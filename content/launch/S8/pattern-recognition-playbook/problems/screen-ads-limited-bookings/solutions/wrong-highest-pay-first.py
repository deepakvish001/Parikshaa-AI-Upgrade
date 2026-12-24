import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, k, g = d[:3]
    ads = [d[3 + 3 * i:6 + 3 * i] for i in range(n)]
    taken = []
    for l, r, p in sorted(ads, key=lambda a: -a[2]):
        if len(taken) < k and all(l >= b + g or a >= r + g for a, b, _ in taken):
            taken.append((l, r, p))
    print(sum(t[2] for t in taken))


main()
