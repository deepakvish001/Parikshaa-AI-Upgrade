import sys


def kth_crowded(n, k, parent, r):
    # parent[i] for i = 2..n, r[i] for i = 1..n. Return the answers of stops 1..n.
    best = [[x] for x in r]
    answer = [-1] * (n + 1)
    for i in range(n, 0, -1):
        answer[i] = best[i][k - 1] if len(best[i]) >= k else -1  # viz: done
        if i > 1:
            p = parent[i]
            best[p] = sorted(set(best[p] + best[i]), reverse=True)[:k]
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    r = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    print(*kth_crowded(n, k, parent, r))


main()
