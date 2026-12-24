import sys


def finish_time(t, k, m):
    # Return the smallest finish time, or -1.
    n = len(t)
    if k * m < n:
        return -1
    low, high = max(t), sum(t)
    while low < high:
        mid = (low + high) // 2
        used, load, people = 1, 0, 0
        for x in t:
            if load + x > mid or people == m:
                used, load, people = used + 1, 0, 0
            load += x
            people += 1
        if used <= k:  # viz: try
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    k, m = int(data[1]), int(data[2])
    t = [int(x) for x in data[3:]]
    print(finish_time(t, k, m))


main()
