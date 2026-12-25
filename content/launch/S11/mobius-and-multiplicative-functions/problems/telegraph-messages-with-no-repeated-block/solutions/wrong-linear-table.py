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

    table = [1]
    for t in range(1, T + 1):
        table.append(sum(table[t - n] for n in lengths if n <= t) % MOD)

    def all_messages(t):
        return table[t]

    def unused(t):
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
    total = 0
    for d, sign in divisors:
        total = (total + sign * all_messages(T // d)) % MOD  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, T = data[0], data[1]
    print(fresh_messages(data[2:2 + k], T))


main()
