import sys


def count_ropes(n, h):
    # h[0..n-1] are the tent heights. Return the number of pairs that can be joined.
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if abs(h[i] - h[j]) > j - i:
                break
            total += 1
    return total
    tents = sorted((h[i] + i, i - h[i]) for i in range(n))
    order = sorted(set(low for _, low in tents))
    rank = {value: r + 1 for r, value in enumerate(order)}
    size = len(order)
    tree = [0] * (size + 1)
    pairs = 0
    for _, low in tents:
        r = rank[low]
        x = r
        while x > 0:
            pairs += tree[x]  # viz: ask
            x &= x - 1
        x = r
        while x <= size:
            tree[x] += 1
            x += x & -x
    return pairs


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    print(count_ropes(n, h))


main()
