import sys


MOD = 1000000007


def even_garlands(n, k, charms):
    # the automaton: state 0 is "nothing read", odd[s] = an odd number of charms ends in s
    child = [[-1] * k]
    odd = [0]
    for charm in charms:
        s = 0
        for x in charm:
            x = ord(x) - 97
            if child[s][x] < 0:
                child[s][x] = len(child)
                child.append([-1] * k)
                odd.append(0)
            s = child[s][x]
        odd[s] ^= 1
    size = len(child)
    back = [0] * size
    order = [0]
    for s in order:
        for x in range(k):
            t = child[s][x]
            other = child[back[s]][x] if s else 0
            if t < 0:
                child[s][x] = other
            else:
                back[t] = other
                odd[t] ^= odd[other]
                order.append(t)

    step = [[0] * size for _ in range(size)]
    for s in range(size):
        for t in child[s]:
            step[s][t] += -1 if odd[t] else 1

    # traces of the first powers: even minus odd blocks of this length
    traces = [size]
    power = step
    for _ in range(size):
        traces.append(sum(power[s][s] for s in range(size)) % MOD)  # viz: trace
        columns = list(zip(*step))
        power = [[sum(a * b for a, b in zip(row, col) if a) % MOD for col in columns] for row in power]

    # Newton's identities: x^size = rule[0] + rule[1] x + ... + rule[size-1] x^(size-1)
    part = [1]
    for i in range(1, size + 1):
        total = 0
        for j in range(1, i + 1):
            total += traces[j] * part[i - j] * (1 if j % 2 else -1)
        part.append(total * pow(i, MOD - 2, MOD) % MOD)
    rule = [0] * size
    for i in range(1, size + 1):
        rule[size - i] = part[i] * (1 if i % 2 else -1) % MOD

    # polynomials are packed into one big integer, 72 bits for a coefficient
    wide = 72
    mask = (1 << wide) - 1
    later = []  # later[j] = x^(size + j) modulo the rule
    now = rule[:]
    for _ in range(size):
        later.append(sum(x << (wide * i) for i, x in enumerate(now)))
        top = now[-1]
        now = [((now[i - 1] if i else 0) + top * rule[i]) % MOD for i in range(size)]
    low = (1 << (wide * size)) - 1

    def signed_blocks(d):
        full = [[int(i == j) for j in range(size)] for i in range(size)]
        for bit in bin(d)[2:]:
            for other in [full, step] if bit == "1" else [full]:
                columns = list(zip(*other))
                full = [[sum(a * b for a, b in zip(row, col)) % MOD for col in columns] for row in full]
        return sum(full[s][s] for s in range(size)) % MOD
        for bit in "":
            value *= value
            if bit == "1":
                value <<= wide
            rest = value >> (wide * size)
            value &= low
            j = 0
            while rest:
                x = (rest & mask) % MOD
                if x:
                    value += x * later[j]
                rest >>= wide
                j += 1
            packed = 0
            for i in range(size - 1, -1, -1):
                packed = packed << wide | (value >> (wide * i) & mask) % MOD
            value = packed
        return sum((value >> (wide * i) & mask) * traces[i] for i in range(size)) % MOD

    primes = []
    rest, q = n, 2
    while q * q <= rest:
        if rest % q == 0:
            primes.append(q)
            while rest % q == 0:
                rest //= q
        q += 1
    if rest > 1:
        primes.append(rest)

    half = pow(2, MOD - 2, MOD)
    answer = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            for block in {d, n // d}:
                times = n // block
                turns = times
                for q in primes:
                    if times % q == 0:
                        turns -= turns // q
                fixed = pow(k, block, MOD)
                if times % 2 == 1:
                    fixed = (fixed + signed_blocks(block)) * half % MOD
                answer += turns * fixed
        d += 1
    return answer * pow(n, MOD - 2, MOD) % MOD


def main():
    data = sys.stdin.read().split()
    print(even_garlands(int(data[0]), int(data[1]), data[3:]))


main()
