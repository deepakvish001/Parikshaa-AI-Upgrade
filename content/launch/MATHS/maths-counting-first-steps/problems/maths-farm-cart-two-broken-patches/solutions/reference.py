import sys


MOD = 1000000007


def cart_routes(h, w, days):
    # Return a list: the number of routes (modulo MOD) for every (r1, c1, r2, c2) in days.
    n = h + w
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def ways(r, c, x, y):
        if x < r or y < c:
            return 0
        down, right = x - r, y - c
        return fact[down + right] * inv[down] % MOD * inv[right] % MOD

    total = ways(1, 1, h, w)
    answer = []
    for r1, c1, r2, c2 in days:
        via_a = ways(1, 1, r1, c1) * ways(r1, c1, h, w) % MOD  # viz: a
        result = total - via_a
        if (r1, c1) != (r2, c2):
            via_b = ways(1, 1, r2, c2) * ways(r2, c2, h, w)
            both = (ways(1, 1, r1, c1) * ways(r1, c1, r2, c2) * ways(r2, c2, h, w)
                    + ways(1, 1, r2, c2) * ways(r2, c2, r1, c1) * ways(r1, c1, h, w))
            result = result - via_b + both  # viz: b
        answer.append(result % MOD)  # viz: put
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    h, w, q = data[0], data[1], data[2]
    days = [tuple(data[3 + 4 * d: 7 + 4 * d]) for d in range(q)]
    print(*cart_routes(h, w, days))


main()
