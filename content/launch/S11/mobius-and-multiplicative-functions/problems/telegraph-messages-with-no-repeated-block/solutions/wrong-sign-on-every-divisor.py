import sys


MOD = 1000000007


def multiply(a, b):
    cols = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, col)) % MOD for col in cols] for row in a]


def fresh_messages(lengths, T):
    step = [[0] * 10 for _ in range(10)]
    for length in lengths:
        step[0][length - 1] += 1
    for i in range(1, 10):
        step[i][i - 1] = 1
    powers = [step]
    while (1 << len(powers)) <= T:
        powers.append(multiply(powers[-1], powers[-1]))

    def all_messages(t):
        state = [1] + [0] * 9
        bit = 0
        while t:
            if t & 1:  # viz: bit
                state = [sum(x * y for x, y in zip(row, state)) % MOD for row in powers[bit]]
            t >>= 1
            bit += 1
        return state[0]

    divisors = [(1, 1)]
    rest, p = T, 2
    while p * p <= rest:
        if rest % p == 0:
            divisors += [(d * p, -sign) for d, sign in divisors]
            while rest % p == 0:
                rest //= p
        p += 1
    if rest > 1:
        divisors += [(d * rest, -sign) for d, sign in divisors]
    small = [x for x in range(1, int(T ** 0.5) + 1) if T % x == 0]
    every = sorted(set(small + [T // x for x in small]))
    primes = [q for q, s in divisors if s == -1 and all(q % x for x in every if 1 < x < q)]
    total = 0
    for d, sign in [(x, (-1) ** sum(x % q == 0 for q in primes)) for x in every]:
        total = (total + sign * all_messages(T // d)) % MOD  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, T = data[0], data[1]
    print(fresh_messages(data[2:2 + k], T))


main()
