import sys
import functools
import itertools


@functools.lru_cache(maxsize=None)
def small_block(m, K):
    # A short block is solved by trying every order.
    for q in itertools.permutations(range(m)):
        if all(v != i for i, v in enumerate(q)) and sum(abs(v - i) for i, v in enumerate(q)) == K:
            return q


def new_spots(n, K):
    # Return the new spots of the robots on spots 1..n, or [] if it is impossible.
    low = n + n % 2
    if n < 2 or K < low or K > n * n // 2:
        return []
    p = [0] * n
    left, m = 0, n
    while m > 0:
        if K <= 2 * m - 2:
            size = K - m + 2
            for i in range(left, left + size - 1):
                p[i] = i + 2
            p[left + size - 1] = left + 1  # viz: ring
            for i in range(left + size, left + m - 1, 2):
                p[i], p[i + 1] = i + 2, i + 1
            break
        if m <= 7:
            for i, v in enumerate(small_block(m, K) or range(m)):
                p[left + i] = left + v + 1
            break
        inside = m - 2 + (m - 2) % 2
        right = left + m - 1
        if K - 2 * (m - 1) >= inside:
            p[left], p[right] = right + 1, left + 1  # viz: ends
            K -= 2 * (m - 1)
            left += 1
        else:
            p[right - 1], p[right] = right + 1, right
            K -= 2
        m -= 2
    return p


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        p = new_spots(int(data[1 + 2 * c]), int(data[2 + 2 * c]))
        if p:
            print(*p)
        else:
            print(-1)


main()
