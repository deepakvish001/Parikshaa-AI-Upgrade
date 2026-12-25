M = 998244353


def transform(v):
    size = len(v)
    h = 1
    while h < size:
        for s in range(0, size, 2 * h):
            x = v[s:s + h]
            y = v[s + h:s + 2 * h]
            v[s:s + h] = [(p + r) % M for p, r in zip(x, y)]
            v[s + h:s + 2 * h] = [(p - r) % M for p, r in zip(x, y)]
        h *= 2


def walks(c, n, k):
    # sequences of k pulls for one transform index
    if k == 1:
        return c % M
    d = n - 1
    u, w = 0, 1
    for bit in bin(k - 2)[2:]:
        u, w = u * (2 * w - c * u) % M, (w * w - d * u * u) % M
        if bit == "1":
            u, w = w, (c * w - d * u) % M
    second = c * c - n
    return (second * w - d * c * u) % M


def lever_ways(m, k, a, t):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
