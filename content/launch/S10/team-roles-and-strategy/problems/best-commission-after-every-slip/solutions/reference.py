import sys


def best_after_each(d, p):
    # slip i says: d[i] is the last usable slot, p[i] the commission. Return the n best totals.
    n = len(d)
    due = [min(x, n) for x in d]
    order = sorted(range(n), key=lambda i: due[i])
    place = [0] * n
    for k, i in enumerate(order):
        place[i] = k
    upto = [0] * (n + 1)
    for x in due:
        upto[x] += 1
    for x in range(1, n + 1):
        upto[x] += upto[x - 1]

    size = 1
    while size < n:
        size *= 2
    none = 10**18
    low = [10**9] * (2 * size)
    low[size:size + n] = range(1, n + 1)
    for v in range(size - 1, 0, -1):
        low[v] = min(low[2 * v], low[2 * v + 1])
    lazy = [0] * (2 * size)
    cheap = [none] * (2 * size)

    def shift(x, delta):
        v = size + x - 1
        low[v] += delta
        lazy[v] += delta
        while v > 1:
            if not v & 1:
                low[v + 1] += delta
                lazy[v + 1] += delta
            v >>= 1
            a, b = low[2 * v], low[2 * v + 1]
            low[v] = (a if a < b else b) + lazy[v]

    def put(k, key):
        v = size + k
        cheap[v] = key
        v >>= 1
        while v:
            a, b = cheap[2 * v], cheap[2 * v + 1]
            cheap[v] = a if a < b else b
            v >>= 1

    total = 0
    answers = []
    for i in range(n):
        total += p[i]
        put(place[i], p[i] * 100000 + i)
        shift(due[i], -1)
        if low[1] < 0:
            v, want = 1, 0
            while v < size:
                want -= lazy[v]
                v *= 2
                if low[v] >= want:
                    v += 1
            count = upto[v - size + 1]
            left, right, best = size, size + count, none
            while left < right:
                if left & 1:
                    best = min(best, cheap[left])
                    left += 1
                if right & 1:
                    right -= 1
                    best = min(best, cheap[right])
                left >>= 1
                right >>= 1
            out = best % 100000
            total -= p[out]
            put(place[out], none)
            shift(due[out], 1)
        answers.append(total)  # viz: slip
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_after_each(data[1::2], data[2::2]), sep="\n")


main()
