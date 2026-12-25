import sys
import heapq


def sort_nearly(n, k, tokens):
    # Every token is at most k places from its sorted place. Return the sorted list.
    res = list(tokens)
    for i in range(1, n):
        x = res[i]
        j = i - 1
        while j >= 0 and res[j] > x:
            res[j + 1] = res[j]
            j -= 1
        res[j + 1] = x
    return res


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    tokens = [int(x) for x in data[2:n + 2]]
    print(*sort_nearly(n, k, tokens))


main()
