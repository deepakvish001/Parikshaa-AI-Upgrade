import sys


def surge_report(times, w, k):
    # times is sorted. Return (minutes with the light on, number of stretches).
    total = stretches = 0
    end = -1
    for i in range(k - 1, len(times)):
        start, stop = times[i], times[i - k + 1] + w  # viz: group
        if start >= stop:
            continue
        if start > end:
            stretches += 1
            total += stop - start
        else:
            total += stop - start
        end = stop  # viz: lit
    return total, stretches


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, k = data[:3]
    print(*surge_report(data[3:], w, k))


main()
