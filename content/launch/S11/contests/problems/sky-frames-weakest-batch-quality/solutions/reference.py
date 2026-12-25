import sys


def best_worst_quality(k, a):
    # Return the largest possible smallest quality.
    low, high = 0, sum(a) // k
    while low < high:
        target = (low + high + 1) // 2
        batches = total = peak = 0
        for x in a:
            total += x
            if x > peak:
                peak = x
            if total - peak >= target:
                batches += 1
                total = peak = 0
        if batches >= k:  # viz: test
            low = target
        else:
            high = target - 1
    return low


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    print(best_worst_quality(k, a))


main()
