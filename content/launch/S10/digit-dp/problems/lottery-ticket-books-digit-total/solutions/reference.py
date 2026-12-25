import sys


def lucky_books(n, k, m):
    # Return how many s in 1..n start a book whose digit total is divisible by m.
    small = [x // 100 + x // 10 % 10 + x % 10 for x in range(1000)]
    low, extra = [], []
    window = sum(small[i % 1000] for i in range(k))
    for l in range(1000):
        low.append(window)
        extra.append(max(0, l + k - 1000))
        window += small[(l + k) % 1000] - small[l]
    f = [[1] + [0] * (m - 1)]
    for length in range(18):
        row = [0] * m
        for d in range(10):
            for r in range(m):
                row[(r + d) % m] += f[length][r]
        f.append(row)

    def below(x):
        result = [0] * m
        text = str(x)
        prefix = 0
        for i, c in enumerate(text):
            row = f[len(text) - 1 - i]
            for v in range(int(c)):
                for r in range(m):
                    result[(r + prefix + v) % m] += row[r]
            prefix += int(c)
        return result

    high, last = divmod(n, 1000)
    total = 0
    t, p = 0, 1
    while p - 1 < high:
        full, rem = divmod(high, 10 * p)
        base = below(full)
        own = sum(map(int, str(full)))
        count = [0] * m
        for d in range(9):
            shift = d + 9 * t
            for r in range(m):
                count[(r + shift) % m] += base[r]
            if d * p + p - 1 < rem:
                count[(own + shift) % m] += 1  # viz: group
        step = 1 - 9 * t
        hist = [0] * m
        for l in range(1000):
            hist[(low[l] + extra[l] * step) % m] += 1
        for r in range(m):
            total += count[r] * hist[-k * r % m]
        t, p = t + 1, p * 10
    now = sum(map(int, str(high)))
    after = sum(map(int, str(high + 1)))
    for l in range(last + 1):
        if (k * now + low[l] + extra[l] * (after - now)) % m == 0:
            total += 1
    if low[0] % m == 0:
        total -= 1
    return total


def main():
    n, k, m = map(int, sys.stdin.read().split())
    print(lucky_books(n, k, m))


main()
