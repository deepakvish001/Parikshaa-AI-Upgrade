import sys


def batches(t, T):
    # How many batches all machines finish by minute T. Python ints never overflow, so no cap.
    return sum(T // x for x in t)


def main():
    data = sys.stdin.buffer.read().split()
    n, P = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    # Decision: are at least P batches ready by minute T?  More minutes never mean fewer batches,
    # so the answer is the FIRST T that works ("first true").
    lo = 1
    hi = min(t) * P   # the fastest machine alone makes P batches by then
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        got = batches(t, mid)   # viz: probe
        if got >= P:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()
