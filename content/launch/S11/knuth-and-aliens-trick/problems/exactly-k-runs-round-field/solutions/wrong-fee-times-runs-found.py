import sys


def best_runs(n, k, a):
    # Return the best profit with exactly k runs on the ring a[0..n-1].
    m = 65536
    low_value = -(1 << 62)
    v = [x * m for x in a]
    rest = v[1:]

    def solve(fee):
        cost = fee * m + 1
        free, run = 0, low_value
        for x in rest:
            start = free - cost
            if run > free:
                free = run
            if start > run:
                run = start
            run += x
        best = free if free > run else run
        free, run = low_value, v[0] - cost
        for x in rest:
            start = free - cost
            if run > free:
                free, run = run, (run if run > start else start) + x
            else:
                run = (run if run > start else start) + x
        if free > best:
            best = free
        first, free, run = v[0], low_value, low_value
        for x in rest:
            start = free - cost
            nxt = (run if run > start else start) + x
            if run > free:
                free = run
            if first > free:
                free = first
            run = nxt
            first += x
        if run > best:
            best = run
        value = (best + m - 1) // m
        return value, value * m - best

    total = sum(abs(x) for x in a)
    low, high = -total - 1, total + 1
    while low < high:
        mid = (low + high) // 2
        value, runs = solve(mid)  # viz: fee
        if runs <= k:
            high = mid
        else:
            low = mid + 1
    value, runs = solve(low)
    return value + low * runs


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(best_runs(n, k, a))


main()
