import sys


def min_minutes(k, total, machines):
    # machines is a list of (t, b, r). Return the smallest number of minutes.
    def packed(minutes):
        counts = []
        for t, b, r in machines:
            rounds, left = divmod(minutes, b * t + r)
            counts.append(min(total, rounds * b + min(b, left // t)))
        counts.sort(reverse=True)
        return sum(counts[:k])

    t, b, r = machines[0]
    low, high = 0, total * t + total // b * r
    while low < high:
        mid = (low + high) // 2
        got = packed(mid)  # viz: try
        if got >= total:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, total = data[:3]
    machines = [(data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]) for i in range(n)]
    print(min_minutes(k, total, machines))


main()
