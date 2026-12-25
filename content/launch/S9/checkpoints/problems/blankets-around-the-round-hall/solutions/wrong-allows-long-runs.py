import sys


MOD = 1000000007


def count_colourings(q, n, m, k):
    # Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
    top = max(n)
    fact = [1] * (top + 1)
    for i in range(2, top + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (top + 1)
    inv[top] = pow(fact[top], MOD - 2, MOD)
    for i in range(top, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(a, b):
        if b < 0 or b > a:
            return 0
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD

    results = []
    for j in range(q):
        cots, colours, pairs = n[j], m[j], k[j]
        answer = 0
        if pairs <= cots:
            left = cots - pairs
            places = choose(cots, pairs)
            if left == 0:
                results.append(colours % MOD)
                continue
            sign = 1 if left % 2 == 0 else -1
            paint = pow(colours - 1, left, MOD) + sign * (colours - 1)
            answer = places * paint % MOD
        results.append(answer)  # viz: ask
    return results


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    n = [int(x) for x in data[1::3]]
    m = [int(x) for x in data[2::3]]
    k = [int(x) for x in data[3::3]]
    print("\n".join(map(str, count_colourings(q, n, m, k))))


main()
