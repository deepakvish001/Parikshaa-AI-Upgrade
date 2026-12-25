import sys


def biggest_stage(d):
    # Return the largest (length * second smallest depth) over runs of 2 or more berths.
    n = len(d)
    before = [max(0, i - 1) for i in range(n + 2)]
    after = [min(n + 1, i + 1) for i in range(n + 2)]
    order = sorted(range(1, n + 1), key=lambda i: d[i - 1])
    best = 0
    for i in reversed(order):
        left, right = before[i], after[i]
        wide = max(right - before[left], after[right] - left) - 1
        if wide >= 2 and wide * d[i - 1] > best:  # viz: berth
            best = wide * d[i - 1]
        after[left] = right
        before[right] = left
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(biggest_stage(data[1:]))


main()
