import sys
import heapq


def sort_nearly(n, k, tokens):
    # Every token is at most k places from its sorted place. Return the sorted list.
    # TODO: your code here
    return tokens


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    tokens = [int(x) for x in data[2:n + 2]]
    print(*sort_nearly(n, k, tokens))


main()
