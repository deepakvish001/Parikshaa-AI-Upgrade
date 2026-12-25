import sys


def mast_heights(n, v):
    # v[0..n-1] are the reports from left to right. Return n heights, or [] if impossible.
    if v[n - 1] != 0:
        return []
    for i in range(n - 1):
        if not 1 <= v[i] <= v[i + 1] + 1:
            return []
    height = [1] * n
    pile = []
    for i in range(n - 1, 0, -1):
        hidden = len(pile) + 1 - v[i - 1]
        for _ in range(hidden):
            low = height[pile.pop()]
            height[i] = max(height[i], low)
            if pile and height[pile[-1]] <= low:
                height[pile[-1]] = low + 1
        pile.append(i)  # viz: push
    while pile:
        low = height[pile.pop()]
        if pile and height[pile[-1]] <= low:
            height[pile[-1]] = low + 1
    order = sorted(range(n), key=lambda i: (height[i], -i))
    for rank, i in enumerate(order):
        height[i] = rank + 1
    return height


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:]]
    height = mast_heights(n, v)
    print(*height) if height else print(-1)


main()
