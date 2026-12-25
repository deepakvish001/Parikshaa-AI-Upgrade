import sys


def most_on_loops(n, k, to):
    # to[i] for i = 1..n. Return the largest number of transformers on loops.
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for v in order:
        waiting[to[v]] -= 1
        if waiting[to[v]] == 0:
            order.append(to[v])
    outside = [False] * (n + 1)
    for v in order:
        outside[v] = True
    down = [0] * (n + 1)
    chains = []
    for v in order:
        length = down[v] + 1  # viz: chain
        w = to[v]
        if outside[w] and length > down[w]:
            if down[w]:
                chains.append(down[w])
            down[w] = length
        else:
            chains.append(length)
    depth = [0] * (n + 1)
    for v in reversed(order):
        depth[v] = depth[to[v]] + 1
    leaves = [True] * (n + 1)
    for v in order:
        leaves[to[v]] = False
    chains = sorted((depth[v] for v in order if leaves[v]), reverse=True)
    return min(n, n - len(order) + sum(chains[:k]))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    to = [0] + data[2:]
    print(most_on_loops(n, k, to))


main()
