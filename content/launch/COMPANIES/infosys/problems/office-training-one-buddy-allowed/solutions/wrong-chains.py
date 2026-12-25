import sys


def best_batch(n, parent, w):
    # parent[i] is the manager of person i (1-based), for i = 2..n. Return the largest value.
    absent = [0] * (n + 1)
    alone = [0] + w
    gain = [None] * (n + 1)
    pair = [0] * (n + 1)
    for v in range(n, 0, -1):
        if gain[v] is not None:
            pair[v] = alone[v] + gain[v]
        best = max(absent[v], alone[v], pair[v])  # viz: done
        if v > 1:
            p = parent[v]
            absent[p] += best
            alone[p] += absent[v]  # viz: up
            g = max(alone[v], pair[v]) - absent[v]
            if gain[p] is None or g > gain[p]:
                gain[p] = g
    return max(absent[1], alone[1], pair[1])


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(best_batch(n, parent, w))


main()
