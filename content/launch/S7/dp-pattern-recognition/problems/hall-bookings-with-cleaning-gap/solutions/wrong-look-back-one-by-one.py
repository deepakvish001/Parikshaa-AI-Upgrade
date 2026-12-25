import sys


def best_fees(shows, g):
    ordered = sorted(shows, key=lambda x: x[1])
    ends = [e for _, e, _ in ordered]
    best = [0] * (len(ordered) + 1)
    for i, (start, end, fee) in enumerate(ordered):
        fits = 0
        for j in range(i):
            if ends[j] <= start - g:
                fits = j + 1
        best[i + 1] = max(best[i], best[fits] + fee)  # viz: show
    return best[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g = data[0], data[1]
    print(best_fees([tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)], g))


from bisect import bisect_right

main()
