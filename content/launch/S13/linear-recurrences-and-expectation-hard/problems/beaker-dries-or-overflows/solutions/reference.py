import sys


MOD = 998244353


def expected_minutes(limit, w, starts):
    # w[0] is the weight of losing one drop, w[j] of gaining j drops. Return the list of answers.
    k = len(w) - 1
    order = k + 2
    inv = pow(w[0], MOD - 2, MOD)
    total = sum(w) * inv % MOD
    # f(y) = value at limit - y drops:  f(y+1) = total * f(y) - sum w[j]/w[0] * f(y-j) - total
    plain = [1, -total] + [x * inv % MOD for x in w[1:]]
    rule = [(a - b) % MOD for a, b in zip(plain + [0], [0] + plain)]
    tail = [-x % MOD for x in reversed(rule[1:])]  # x^order = sum tail[e] * x^e

    def far(y):
        # f(y) = first * c + second, from g(i) = f(i + 1 - k) with g(k) = c, g(k+1) = total * (c - 1)
        r = [1] + [0] * (order - 1)
        for bit in bin(y + k - 1)[2:]:
            square = [0] * (2 * order)
            for i, a in enumerate(r):
                if a:
                    for j, b in enumerate(r, i):
                        square[j] += a * b
            if bit == "1":
                square = [0] + square[:-1]  # times x
            for e in range(2 * order - 1, order - 1, -1):
                a = square[e] % MOD
                if a:
                    for j, b in enumerate(tail, e - order):
                        square[j] += a * b
            r = [x % MOD for x in square[:order]]  # viz: bit
        second = r[k + 1] * total % MOD
        return (r[k] + second) % MOD, -second

    first, second = far(limit)
    c = -second * pow(first, MOD - 2, MOD) % MOD
    answer = []
    for s in starts:
        first, second = far(limit - s)
        answer.append((first * c + second) % MOD)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    limit, k, q = data[:3]
    print(*expected_minutes(limit, data[3 : k + 4], data[k + 4 : k + 4 + q]), sep="\n")


main()
