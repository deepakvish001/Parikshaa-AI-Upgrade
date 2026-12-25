import sys


def is_prime(n):
    bases = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)
    if n < 2:
        return False
    for p in bases:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in bases:
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def common(a, b):
    while b:
        a, b = b, a % b
    return a


def rho(n):
    # one proper divisor of a composite n
    if n % 2 == 0:
        return 2
    c = 0
    while True:
        c += 1
        x = y = ys = 2
        q = g = 1
        r = 1
        while g == 1:
            x = y
            for _ in range(r):
                y = (y * y + c) % n
            k = 0
            while k < r and g == 1:
                ys = y
                for _ in range(min(128, r - k)):
                    y = (y * y + c) % n
                    q = q * abs(x - y) % n
                g = common(q, n)
                k += 128
            r *= 2
        if g == n:
            g = 1
            while g == 1:
                ys = (ys * ys + c) % n
                g = common(abs(x - ys), n)
        if g != n:
            return g


def factor_into(n, out):
    # adds the prime factors of n, with repeats, to out
    if n == 1:
        return
    if is_prime(n):
        out.append(n)
        return
    d = rho(n)
    factor_into(d, out)
    factor_into(n // d, out)


MOD = 1000000007


def count_growths(n, cracked):
    # Count the ordered ways from 1 to n, one prime at a time, avoiding cracked sizes.
    found = []
    factor_into(n, found)
    primes = sorted(set(found))
    exps = [found.count(p) for p in primes]
    stride, total = [], 1
    for e in exps:
        stride.append(total)
        total *= e + 1
    blocked = bytearray(total)
    for size in cracked:
        if n % size == 0:
            index = 0
            for p, s in zip(primes, stride):
                while size % p == 0:
                    size //= p
                    index += s
            blocked[index] = 1
    from math import factorial

    def orders(counts):
        out = factorial(sum(counts))
        for c in counts:
            out //= factorial(c)
        return out

    answer = orders(exps)
    for index in range(total):
        if blocked[index]:
            below, at = [], index
            for e in exps:
                below.append(at % (e + 1))
                at //= e + 1
            answer -= orders(below) * orders([e - x for e, x in zip(exps, below)])
    return answer % MOD
    ways = [0] * total
    ways[0] = 0 if blocked[0] else 1
    digit = [0] * len(primes)
    for index in range(1, total):
        i = 0
        while digit[i] == exps[i]:
            digit[i] = 0
            i += 1
        digit[i] += 1
        if not blocked[index]:
            ways[index] = sum(ways[index - s] for s, d in zip(stride, digit) if d) % MOD  # viz: size
    return ways[total - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_growths(data[0], data[2:2 + data[1]]))


main()
