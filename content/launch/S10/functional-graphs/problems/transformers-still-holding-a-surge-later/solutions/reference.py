import sys


def live_transformers(n, to, ks):
    # to[i] for i = 1..n. Return the answer for every k in ks.
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    height = [0] * (n + 1)
    for v in order:
        w = to[v]
        height[w] = max(height[w], height[v] + 1)  # viz: peel
        waiting[w] -= 1
        if waiting[w] == 0:
            order.append(w)
    at_least = [0] * (n + 2)
    for v in order:
        at_least[height[v]] += 1
    for h in range(n, -1, -1):
        at_least[h] += at_least[h + 1]
    loops = n - len(order)
    return [loops + (at_least[k] if k <= n else 0) for k in ks]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[2:n + 2]
    print(*live_transformers(n, to, data[n + 2:]), sep="\n")


main()
