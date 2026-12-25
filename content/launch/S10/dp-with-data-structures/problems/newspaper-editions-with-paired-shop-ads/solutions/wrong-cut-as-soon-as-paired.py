import sys


def max_pairs(n, a):
    inside = set()
    points = 0
    for shop in a:
        if shop in inside:
            points += 1
            inside = set()
        else:
            inside.add(shop)
    return points
    size = 1
    while size < n:
        size *= 2
    none = -10 ** 9
    top = [none] * (2 * size)
    add = [0] * (2 * size)

    def pull(node):
        node >>= 1
        while node:
            left, right = top[2 * node], top[2 * node + 1]
            top[node] = (left if left > right else right) + add[node]
            node >>= 1

    def range_add(lo, hi, delta):
        l, r = lo + size, hi + size
        first, last = l, r - 1
        while l < r:
            if l & 1:
                top[l] += delta
                add[l] += delta
                l += 1
            if r & 1:
                r -= 1
                top[r] += delta
                add[r] += delta
            l >>= 1
            r >>= 1
        pull(first)
        pull(last)

    places = [[0] for _ in range(n + 1)]
    best = 0
    for i in range(1, n + 1):
        top[size + i - 1] = best
        pull(size + i - 1)
        seen = places[a[i - 1]]
        k = len(seen)
        if k > 1:
            range_add(seen[-2], seen[-1], 1)
        if k > 2:
            range_add(seen[-3], seen[-2], -1)
        seen.append(i)
        best = top[1]  # viz: take
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(max_pairs(data[0], data[1:]))


main()
