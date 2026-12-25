import sys


def smallest_limit(a, d, w):
    # Return the smallest daily limit that finishes the tour in at most d days.
    def days_needed(limit):
        days, today = 1, 0
        for stretch in a:
            if today + stretch > limit:
                days += 1
                today = w
                if today + stretch > limit:
                    return d + 1
            today += stretch
        return days

    low, high = max(a), sum(a)
    while low < high:
        mid = (low + high) // 2
        days = days_needed(mid)  # viz: try
        if days <= d:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_limit(data[3:], data[1], data[2]))


main()
