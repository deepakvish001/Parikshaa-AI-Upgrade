import sys


def shortest_span(main_times, feature, x, y):
    # Return the smallest length, or -1.
    a = sorted(main_times)
    b = sorted(feature)
    if x > len(a) or y > len(b):
        return -1
    i = min(range(len(a) - x + 1), key=lambda s: a[s + x - 1] - a[s])
    low, high = a[i], a[i + x - 1]
    return min(max(high, b[j + y - 1]) - min(low, b[j]) for j in range(len(b) - y + 1))
    events = sorted([(t, 0) for t in main_times] + [(t, 1) for t in feature])
    have = [0, 0]
    left = 0
    best = -1
    for time, branch in events:
        have[branch] += 1  # viz: add
        while have[0] >= x and have[1] >= y:
            span = time - events[left][0]
            if best < 0 or span < best:
                best = span
            have[events[left][1]] -= 1
            left += 1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, x, y = data[:4]
    print(shortest_span(data[4:4 + n], data[4 + n:], x, y))


main()
