import sys


def kth_bill(w, k):
    # Return the k-th smallest (length * sum) over all runs of w.
    prefix = [0]
    for v in w:
        prefix.append(prefix[-1] + v)

    def at_most(x):
        found = left = 0
        for right in range(1, len(prefix)):
            high = prefix[right]
            while left < right and (right - left) * (high - prefix[left]) > x:
                left += 1
            found += right - left
        return found

    lo, hi = 1, len(w) * prefix[-1]
    while lo < hi:
        mid = (lo + hi) // 2  # viz: try
        if at_most(mid) >= k:
            hi = mid  # viz: yes
        else:
            lo = mid + 1  # viz: no
    return lo


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(kth_bill(data[2:], data[1]))


main()
