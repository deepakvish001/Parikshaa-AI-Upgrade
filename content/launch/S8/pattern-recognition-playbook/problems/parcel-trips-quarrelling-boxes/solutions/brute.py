import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, W, k = d[:3]
    w = d[3:3 + n]
    rest = d[3 + n:]
    bad = set()
    for i in range(k):
        a, b = rest[2 * i] - 1, rest[2 * i + 1] - 1
        bad.add((a, b))
        bad.add((b, a))
    best = n

    def place(i, trips):
        nonlocal best
        if i == n:
            best = min(best, len(trips))
            return
        for trip in trips:
            if sum(w[j] for j in trip) + w[i] <= W and all((i, j) not in bad for j in trip):
                trip.append(i)
                place(i + 1, trips)
                trip.pop()
        trips.append([i])
        place(i + 1, trips)
        trips.pop()

    place(0, [])
    print(best)


main()
