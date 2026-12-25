import sys
from operator import mul

MOD = 1000000007


def times(a, b):
    cols = list(zip(*b))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in a]


def call_routes(rota, queries):
    # rota is a list of tables (lists of 0/1 strings), queries a list of (n, t).
    m, size = len(rota[0]), len(rota)
    prefix = [[[int(i == j) for j in range(m)] for i in range(m)]]
    for table in rota:
        prefix.append(times(prefix[-1], [[int(c) for c in row] for row in table]))
    power = [prefix[-1]]
    for _ in range(59):
        power.append(times(power[-1], power[-1]))
    power_cols = [list(zip(*p)) for p in power]
    prefix_cols = [list(zip(*p)) for p in prefix]
    answers = []
    for n, t in queries:
        k, r = divmod(n, size)
        vec = [1] + [0] * (m - 1)
        if r:
            vec = [sum(map(mul, vec, col)) % MOD for col in prefix_cols[r]]
            r = 0
        for bit in range(k.bit_length()):
            if k >> bit & 1:
                vec = [sum(map(mul, vec, col)) % MOD for col in power_cols[bit]]  # viz: jump
        if r:
            vec = [sum(map(mul, vec, col)) % MOD for col in prefix_cols[r]]  # viz: rest
        answers.append(vec[t - 1])
    return answers


def main():
    data = sys.stdin.read().split()
    m, size, q = int(data[0]), int(data[1]), int(data[2])
    rota = [data[3 + i * m:3 + (i + 1) * m] for i in range(size)]
    rest = data[3 + size * m:]
    queries = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(q)]
    print(*call_routes(rota, queries), sep="\n")


main()
