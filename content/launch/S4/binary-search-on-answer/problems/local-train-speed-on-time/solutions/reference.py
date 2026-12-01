import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    whole, frac = data[1].decode().split(".")
    h = int(whole) * 100 + int(frac)   # H in hundredths of an hour
    d = [int(x) for x in data[2:2 + n]]
    first, dl = d[:-1], d[-1]

    def trip(s):
        # hundredths of an hour from the start to the last station at speed s
        hours = sum((x + s - 1) // s for x in first)   # each of these legs ends on a whole hour
        return 100 * hours + (100 * dl + s - 1) // s   # the last leg: no wait after it

    lo, hi = 1, 100 * max(d)   # at speed 100 * max(d) the trip is at most n - 1 + 0.01 hours
    ans = -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        t = trip(mid)
        if t <= h:
            ans = mid   # viz: yes
            hi = mid - 1
        else:
            lo = mid + 1   # viz: no
    print(ans)


main()
