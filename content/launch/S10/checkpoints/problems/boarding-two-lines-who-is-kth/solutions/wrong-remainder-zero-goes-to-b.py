import sys


def who_is_kth(p, q, a, b, k):
    # Return (line, number), for example ("A", 3).
    def from_a(m):
        rounds, rest = divmod(m, a + b)
        x = rounds * a + min(rest, a)
        return max(min(x, p), m - q)

    x = from_a(k)
    if (k % (a + b) < a and k % (a + b) > 0 and x <= p and k - x < q) or x - from_a(k - 1) == 1 and x >= p:
        return "A", x
    return "B", k - x


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q, a, b, n = data[:5]
    for k in data[5:]:
        print(*who_is_kth(p, q, a, b, k))


main()
