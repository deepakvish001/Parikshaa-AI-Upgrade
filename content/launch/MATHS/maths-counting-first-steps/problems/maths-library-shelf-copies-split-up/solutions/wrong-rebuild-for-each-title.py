import sys


MOD = 1000000007


def split_rows(c):
    # Return a list: for each title the number of rows where its copies are not together.
    s = sum(c)
    fact = [1] * (s + 1)
    for i in range(1, s + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (s + 1)
    inv[s] = pow(fact[s], MOD - 2, MOD)
    for i in range(s, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    base = 1
    for x in c:
        base = base * inv[x] % MOD
    total = fact[s] * base % MOD
    answer = []
    for x in c:
        base = 1
        for y in c:
            base = base * inv[y] % MOD
        block = fact[s - x + 1] * base % MOD * fact[x] % MOD  # viz: one
        answer.append((total - block) % MOD)  # viz: put
    return answer


def main():
    data = sys.stdin.read().split()
    c = [int(x) for x in data[1:]]
    print(*split_rows(c))


main()
