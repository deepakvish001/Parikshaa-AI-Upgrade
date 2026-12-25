import sys


def best_route(n, x, v):
    none = -10**18
    dp = [[none] * n for _ in range(n)]
    answer = v[0]
    for k in range(1, n):
        dp[0][k] = v[0] + v[k]
        answer = max(answer, dp[0][k])
    for i in range(1, n):
        here = x[i]
        row = dp[i]
        q = deque()
        j = i - 1
        for k in range(i + 1, n):
            d = x[k] - here
            while j >= 0 and here - x[j] <= d:
                value = dp[j][i]
                while q and dp[q[-1]][i] <= value:
                    q.pop()
                q.append(j)
                j -= 1
            while q and 2 * (here - x[q[0]]) < d:
                q.popleft()
            if q and dp[q[0]][i] > none:
                row[k] = dp[q[0]][i] + v[k]  # viz: span
                if row[k] > answer:
                    answer = row[k]
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_route(n, data[1:n + 1], data[n + 1:]))


from collections import deque
main()
