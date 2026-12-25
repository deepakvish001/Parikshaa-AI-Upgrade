import sys


def best_dispatch(n, k, p, w, c):
    # Return (x, score): the smallest integer x with the smallest score.
    stations = list(zip(p, w, c))

    def score(x):
        times = sorted([a * abs(x - q) + b for q, a, b in stations], reverse=True)
        return sum(times[:k])

    places = sorted(set(p))
    lo, hi = 0, len(places) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if score(places[mid]) <= score(places[mid + 1]):
            hi = mid
        else:
            lo = mid + 1
    return places[lo], score(places[lo])


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(*best_dispatch(n, k, d[2::3], d[3::3], d[4::3]))


main()
