def primes_up_to(limit):
    flag = bytearray([1]) * (limit + 1)
    flag[:2] = b"\x00\x00"[:limit + 1]
    for p in range(2, int(limit ** 0.5) + 1):
        if flag[p]:
            flag[p * p::p] = bytes(len(range(p * p, limit + 1, p)))
    return [p for p in range(2, limit + 1) if flag[p]]


def power_in(x, p):
    total = 0
    while x:
        x //= p
        total += x
    return total


def binomial(top, r, mod, primes):
    if r < 0 or r > top:
        return 0
    value = 1 % mod
    for p in primes:
        if p > top:
            break
        e = power_in(top, p) - power_in(r, p) - power_in(top - r, p)  # viz: prime
        if e:
            value = value * pow(p, e, mod) % mod
    return value


def count_logs(cases, mod):
    # cases is a list of (n, s, k). Return the list of answers modulo mod.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
