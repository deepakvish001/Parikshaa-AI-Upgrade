import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, W, k = d[:3]
    w = d[3:3 + n]
    rest = d[3 + n:]
    bad = set()
    for i in range(k):
        a, b = rest[2 * i] - 1, rest[2 * i + 1] - 1
        bad.add((a, b))
        bad.add((b, a))
    trips = []
    for i in sorted(range(n), key=lambda i: -w[i]):
        for trip in trips:
            if sum(w[j] for j in trip) + w[i] <= W and all((i, j) not in bad for j in trip):
                trip.append(i)
                break
        else:
            trips.append([i])
    print(len(trips))


main()
