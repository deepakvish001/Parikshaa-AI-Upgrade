import sys


def longest_sum_run(scores):
    n = len(scores)
    length = [[2] * n for _ in range(n)]
    best = 0
    for k in range(2, n):
        i, j = 0, k - 1
        length[0] = [2] * n
        target = scores[k]
        while i < j:
            total = scores[i] + scores[j]
            if total < target:
                i += 1
            elif total > target:
                j -= 1
            else:
                if i != 0 and length[i][j] == 2:
                    i += 1
                    j -= 1
                    continue
                size = length[j][k] = length[i][j] + 1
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
