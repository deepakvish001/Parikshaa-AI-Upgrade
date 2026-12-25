import sys
import heapq


def best_season(m, b, d, w):
    # b[t - 1] is the grant of day t; group i has last day d[i] and pays w[i]. Return the income.
    due = [[] for _ in range(m + 1)]
    for i in range(len(d)):
        due[d[i]].append(w[i])
    groups = []
    for t in range(1, m + 1):
        for pay in due[t]:
            heapq.heappush(groups, pay)
            if len(groups) > t:
                heapq.heappop(groups)
    days = []
    able = 0  # groups that can come on day t or later
    for t in range(m, 0, -1):
        able += len(due[t])
        heapq.heappush(days, b[t - 1])
        dropped = heapq.heappop(days) if len(days) > able else None  # viz: day
    return sum(groups) + sum(days)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    m, n = data[0], data[1]
    print(best_season(m, data[2:2 + m], data[2 + m::2], data[3 + m::2]))


main()
