import sys


def count_drops(n, k, score):
    # Return the number of pairs i < j with score[i] - score[j] == k.
    seen = {}
    total = 0
    for j in range(n):
        total += seen.get(score[j] + k, 0)
        if k:
            total += seen.get(score[j] - k, 0)
        seen[score[j]] = seen.get(score[j], 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(count_drops(n, k, data[2:2 + n]))


main()
