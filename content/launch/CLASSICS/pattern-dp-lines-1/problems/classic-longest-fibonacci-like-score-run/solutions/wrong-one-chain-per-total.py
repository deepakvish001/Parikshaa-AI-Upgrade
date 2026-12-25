import sys


def longest_sum_run(scores):
    n = len(scores)
    size_at = [1] * n
    before = [-1] * n
    best = 0
    for k in range(2, n):
        i, j = 0, k - 1
        target = scores[k]
        while i < j:
            total = scores[i] + scores[j]
            if total < target:
                i += 1
            elif total > target:
                j -= 1
            else:
                if before[j] >= 0 and scores[before[j]] + scores[j] == scores[k]:
                    size = size_at[j] + 1
                else:
                    size = 3
                if size > size_at[k]:
                    size_at[k] = size
                    before[k] = j
                if size > best:
                    best = size
                i += 1
                j -= 1
    return best


def main():
    data = sys.stdin.read().split()
    scores = [int(x) for x in data[1:]]
    print(longest_sum_run(scores))


main()
