import sys


def least_board(d, c):
    # d[i], c[i]: minutes and cut-off of lot i+1. Return the smallest sum of finishing minutes, or -1.
    clock = 0
    total = 0
    for cut, need in sorted(zip(c, d)):
        clock += need
        total += clock
        if clock > cut:
            return -1
    return total
    lots = []
    n = len(lots)
    clock = sum(d)
    ready = []  # lengths of the lots that may end here, stored negative
    at = 0
    answer = 0
    for place in range(n):
        while at < n and lots[at][0] >= clock:
            heapq.heappush(ready, -lots[at][1])
            at += 1
        if len(ready) == 0:
            return -1
        longest = -heapq.heappop(ready)
        answer += clock
        clock -= longest  # viz: last
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(least_board(data[1:n + 1], data[n + 1:]))


import heapq

main()
