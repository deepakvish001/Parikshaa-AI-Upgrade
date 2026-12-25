import sys


def best_final(start, low, high, k, delta):
    n = len(delta)
    far = 10**18
    tail = [(0, -far, far)] * (n + 1)
    for i in range(n - 1, -1, -1):
        shift, a, b = tail[i + 1]
        tail[i] = (delta[i] + shift, min(b, max(a, low + shift)), min(b, max(a, high + shift)))
    sums = [sum(delta[:k])]
    for i in range(k, n):
        sums.append(sums[-1] + delta[i] - delta[i - k])
    s = sums.index(min(sums))
    rating = start
    for i in range(n):
        if not s <= i < s + k:
            rating = min(high, max(low, rating + delta[i]))
    return rating, s + 1
    best, at, rating = -1, 0, start
    for first in range(n - k + 1):
        shift, a, b = tail[first + k]
        final = min(b, max(a, rating + shift))  # viz: join
        if final > best:
            best, at = final, first + 1
        rating = min(high, max(low, rating + delta[first]))
    return best, at


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, start, low, high = data[:5]
    print(*best_final(start, low, high, k, data[5:]))


main()
