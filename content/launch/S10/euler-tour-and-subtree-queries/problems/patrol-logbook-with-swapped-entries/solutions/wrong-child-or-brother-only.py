import sys


def check_log(n, parent, log, swaps):
    # parent[v] for v = 2..n; log is a list of n villages; swaps is a list of (i, j), 1-based. Return a list of 1/0.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(kids[v])
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    for i, v in enumerate(order):
        tin[v] = i
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    log = list(log)

    def breaks(k):
        p = parent[log[k + 1]]
        return not (p and (p == log[k] or p == parent[log[k]]))

    bad = sum(breaks(k) for k in range(n - 1))
    answers = []
    for i, j in swaps:
        a, b = i - 1, j - 1
        near = {k for k in (a - 1, a, b - 1, b) if 0 <= k < n - 1}
        for k in near:
            bad -= breaks(k)
        log[a], log[b] = log[b], log[a]
        for k in near:
            bad += breaks(k)  # viz: pair
        answers.append(1 if bad == 0 else 0)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    log = [int(x) for x in data[n + 1 : 2 * n + 1]]
    swaps = [(int(data[2 * n + 1 + 2 * k]), int(data[2 * n + 2 + 2 * k])) for k in range(q)]
    print("\n".join("YES" if a else "NO" for a in check_log(n, parent, log, swaps)))


main()
