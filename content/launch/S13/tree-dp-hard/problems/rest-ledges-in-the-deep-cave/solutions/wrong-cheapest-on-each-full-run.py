import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    cost = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:]
    depth = [0] * (n + 1)
    for v in range(1, n + 1):
        depth[v] = depth[up[v]] + 1
    has = [False] * (n + 1)
    answer = 0
    for v in sorted(range(1, n + 1), key=lambda x: -depth[x]):
        if depth[v] < k:
            continue
        run, at = [], v
        while len(run) < k and not has[at]:
            run.append(at)
            at = up[at]
        if len(run) == k:
            best = min(run, key=lambda x: (cost[x], depth[x]))
            has[best] = True
            answer += cost[best]
    print(answer)


main()
