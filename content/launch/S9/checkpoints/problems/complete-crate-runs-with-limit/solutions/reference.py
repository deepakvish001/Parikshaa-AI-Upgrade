import sys


def count_runs(c, b, k):
    # c[i] is the bit mask of crate i. Return the number of good runs.
    have = [0] * b
    last = [-1] * b
    low = 0
    good = 0
    for r, mask in enumerate(c):
        over = False
        for j in range(b):
            if mask >> j & 1:
                have[j] += 1
                last[j] = r
                if have[j] > k:
                    over = True
        while over:
            gone = c[low]
            low += 1
            over = False
            for j in range(b):
                have[j] -= gone >> j & 1
                if have[j] > k:
                    over = True
        high = min(last)
        good += max(0, high - low + 1)  # viz: end
    return good


def main():
    data = sys.stdin.read().split()
    b, k = int(data[1]), int(data[2])
    print(count_runs([int(x) for x in data[3:]], b, k))


main()
