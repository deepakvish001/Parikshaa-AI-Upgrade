MOD = 998244353


def transform(a):
    size, h = len(a), 1
    while h < size:
        for i in range(0, size, 2 * h):
            x, y = a[i:i + h], a[i + h:i + 2 * h]
            a[i:i + h] = [(u + v) % MOD for u, v in zip(x, y)]
            a[i + h:i + 2 * h] = [(u - v) % MOD for u, v in zip(x, y)]
        h *= 2


def stamp_counts(m, k, code):
    # Return a list of 2^m counts modulo 998244353.
    # TODO: your code here
    return [0] * (1 << m)


def main():
    # read the input, solve, print
    pass


main()
