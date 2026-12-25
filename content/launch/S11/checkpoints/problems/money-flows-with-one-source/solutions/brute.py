import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    pairs = [(data[4 + 2 * i] - 1, data[5 + 2 * i] - 1) for i in range(m)]
    total = 0
    for code in range(1 << m):
        out = [0] * n
        into = [0] * n
        for i, (a, b) in enumerate(pairs):
            if code >> i & 1:
                a, b = b, a
            out[a] |= 1 << b
            into[b] |= 1 << a
        if any((into[x] == 0) != (x == s - 1) for x in range(n)):
            continue
        if any((out[x] == 0) != (x == t - 1) for x in range(n)):
            continue
        left = (1 << n) - 1
        while left:
            sinks = 0
            for x in range(n):
                if left >> x & 1 and not out[x] & left:
                    sinks |= 1 << x
            if not sinks:
                break
            left ^= sinks
        if not left:
            total += 1
    print(total)


main()
