import sys


def alert_time(n, p, k):
    # p[i] is the senior of member i, for i = 2..n. Return the smallest minute.
    low, high = 0, n - 1
    while low < high:
        mid = (low + high) // 2  # viz: try
        wait = [None] * (n + 1)
        pagers = 0
        for v in range(n, 0, -1):
            latest = mid
            times = wait[v]
            if times:
                times.sort()
                kept = 0
                for t in times:
                    if t > kept:
                        kept += 1
                pagers += len(times) - kept
                first = len(times) - kept
                for j in range(min(kept, 1)):
                    if times[first + j] - j - 1 < latest:
                        latest = times[first + j] - j - 1
            if v > 1:
                if wait[p[v]] is None:
                    wait[p[v]] = [latest]
                else:
                    wait[p[v]].append(latest)
        if pagers <= k:
            high = mid  # viz: yes
        else:
            low = mid + 1  # viz: no
    return low


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [0, 0] + [int(x) for x in data[2:]]
    print(alert_time(n, p, k))


main()
