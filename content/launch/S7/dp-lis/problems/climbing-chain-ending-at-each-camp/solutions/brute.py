import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:]]
    best = [0] * n
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if all(h[a] < h[b] for a, b in zip(chosen, chosen[1:])):
            best[chosen[-1]] = max(best[chosen[-1]], len(chosen))
    print(*best)


main()
