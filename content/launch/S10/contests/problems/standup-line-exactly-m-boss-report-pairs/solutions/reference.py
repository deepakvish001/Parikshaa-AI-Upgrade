import sys


def count_lines(n, boss, m):
    # boss[i] is the boss of agent i for i = 2..n. Return the count modulo 998244353.
    mod = 998244353
    width = 80

    def pack(poly):
        return int.from_bytes(b"".join(v.to_bytes(10, "little") for v in poly), "little")

    def unpack(number, length):
        raw = number.to_bytes(10 * length, "little")
        return [int.from_bytes(raw[i : i + 10], "little") % mod for i in range(0, 10 * length, 10)]

    # ways[v][d][j]: j links chosen below v, and v itself uses d of them
    ways = [None] + [[[1], [0], [0]] for _ in range(n)]
    for child in range(n, 1, -1):
        parent = boss[child]
        c0, c1, c2 = ways[child]
        ways[child] = None
        p0, p1, p2 = ways[parent]
        free = [(a + b) % mod for a, b in zip(c0, c1)]
        cut = [(a + 2 * b + 2 * c) % mod for a, b, c in zip(c0, c1, c2)]
        length = len(p0) + len(c0)
        if len(c0) == 1:  # a single agent: no multiplication needed
            new0 = p0 + [0]
            new1 = [(a + b) % mod for a, b in zip(p1 + [0], [0] + p0)]
            new2 = [(a + b) % mod for a, b in zip(p2 + [0], [0] + p1)]
        elif len(p0) == 1:  # the parent has no other child yet
            new0 = cut + [0]
            new1 = [0] + free
            new2 = [0] * length
        else:
            d0, d1, d2, up, down = pack(p0), pack(p1), pack(p2), pack(free), pack(cut)
            new0 = unpack(d0 * down, length)
            new1 = unpack(d1 * down + ((d0 * up) << width), length)
            new2 = unpack(d2 * down + ((d1 * up) << width), length)
        ways[parent] = [new0, new1, new2]  # viz: merge
    total = [(a + 2 * b + 2 * c) % mod for a, b, c in zip(*ways[1])]
    factorial = [1] * (n + 1)
    for i in range(1, n + 1):
        factorial[i] = factorial[i - 1] * i % mod
    inverse = [1] * (n + 1)
    inverse[n] = pow(factorial[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % mod
    answer = 0
    for j in range(m, n):
        term = factorial[j] * inverse[m] % mod * inverse[j - m] % mod * total[j] % mod * factorial[n - j]
        answer += -term if (j - m) % 2 else term
    return answer % mod


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    boss = [0, 0] + data[2:]
    print(count_lines(n, boss, m))


main()
