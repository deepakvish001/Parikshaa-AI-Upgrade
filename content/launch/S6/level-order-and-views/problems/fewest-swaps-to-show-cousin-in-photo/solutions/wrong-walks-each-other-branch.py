import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(v) for v in data[1:m + 1]]
    rest = [int(v) for v in data[m + 1:]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m and a[at] != -1:
                side[i] = len(val)
                val.append(a[at])
                left.append(-1)
                right.append(-1)
            at += 1
        i += 1
    n = len(val)

    x = rest[0]
    up = [-1] * n
    for u in range(n):
        for c in (left[u], right[u]):
            if c != -1:
                up[c] = u
    target = val.index(x)
    chain, u = [target], target
    while up[u] != -1:
        u = up[u]
        chain.append(u)
    swaps = 0
    for i in range(1, len(chain)):
        a_, below = chain[i], chain[i - 1]
        reach = False
        stack = [(a_, 0, False)]
        while stack:
            u, d, other = stack.pop()
            if d == i and other:
                reach = True
            for c in (left[u], right[u]):
                if c != -1:
                    stack.append((c, d + 1, other or (u == a_ and c != below)))
        if below == left[a_] and reach:
            swaps += 1
    print(swaps)


main()
