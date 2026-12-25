import sys


def main():
    data = sys.stdin.read().split()
    n, w, lo, hi = map(int, data[:4])
    v = [int(x) for x in data[4:]]
    sums = [sum(v[r::w]) for r in range(w)]
    sums.sort(reverse=True)
    best = max(sum(sums[:k]) for k in range(lo, hi + 1))
    print(best)


main()
