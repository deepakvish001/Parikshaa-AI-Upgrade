import sys


def fastest_finish(n, s, m, a, k, r):
    # Robot i: a[i] minutes a parcel, rests r[i] after every k[i] parcels. Return the smallest minutes.
    chosen = sorted(range(n), key=lambda i: a[i])[:s]
    a, k, r = [a[i] for i in chosen], [k[i] for i in chosen], [r[i] for i in chosen]
    low, high = 1, m * a[0] + (m - 1) // k[0] * r[0]
    while low < high:
        mid = (low + high) // 2
        made = []
        for x, size, rest in zip(a, k, r):
            blocks, left = divmod(mid, size * x + rest)
            made.append(blocks * size + min(size, left // x))
        made.sort(reverse=True)
        if sum(made[:s]) >= m:  # viz: check
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    n, s, m = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + 3 * n:3]]
    k = [int(x) for x in data[4:4 + 3 * n:3]]
    r = [int(x) for x in data[5:5 + 3 * n:3]]
    print(fastest_finish(n, s, m, a, k, r))


main()
