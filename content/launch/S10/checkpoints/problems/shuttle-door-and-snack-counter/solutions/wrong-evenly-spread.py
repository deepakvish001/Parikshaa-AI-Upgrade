import sys


def lucky_minute(a, u, b, v, k):
    def open_before(x):
        return x // b * v + min(x % b, v)

    g, r = a, b
    while r:
        g, r = r, g % r
    stays = b // g
    total = 0
    for i in range(stays):
        total += open_before(i * a + u) - open_before(i * a)
    full = (k - 1) // total
    left = (k - 1) % total
    return full * stays * a + left * (stays * a) // total
    for i in range(stays):
        first = open_before(i * a)
        here = open_before(i * a + u) - first  # viz: stay
        if left < here:
            index = first + left
            return full * stays * a + index // v * b + index % v  # viz: found
        left -= here
    return -1


def main():
    a, u, b, v, k = map(int, sys.stdin.read().split())
    print(lucky_minute(a, u, b, v, k))


main()
