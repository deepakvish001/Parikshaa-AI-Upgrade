import sys


def days_at(w, cap):
    # Load parcels in order; when the next one does not fit, the tempo leaves and a new day starts.
    # cap >= max(w), so every parcel fits on an empty tempo.
    days, load = 1, 0
    for x in w:
        if load + x > cap:
            days += 1
            load = x
        else:
            load += x
    return days


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:2 + n]]
    # Decision: can a tempo of capacity cap ship all parcels, in order, in d days? If cap works, cap + 1 works.
    # lo = max(w): a smaller tempo cannot carry the heaviest parcel. hi = sum(w): 1 day carries everything.
    lo, hi = max(w), sum(w)
    ans = hi  # viz: range
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        days = days_at(w, mid)  # viz: mid
        if days <= d:
            ans = mid
            hi = mid - 1  # viz: yes
        else:
            lo = mid + 1  # viz: no
    sys.stdout.write(f"{ans}\n")


main()
