import sys
import heapq


def sort_nearly(n, k, tokens):
    # Every token is at most k places from its sorted place. Return the sorted list.
    res = []
    for i in range(0, n, k + 1):
        res += sorted(tokens[i:i + k + 1])
    return res


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    tokens = [int(x) for x in data[2:n + 2]]
    print(*sort_nearly(n, k, tokens))


main()
