import sys


MOD = 1000000007


def count_tyings(n, ties):
    fact = [1] * (n + 2)
    for i in range(1, n + 2):
        fact[i] = fact[i - 1] * i % MOD
    inverse = [1] * (n + 2)
    inverse[n + 1] = pow(fact[n + 1], MOD - 2, MOD)
    for i in range(n + 1, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD

    def regions(free):
        if free % 2:
            return 0
        half = free // 2
        return fact[free] * inverse[half] % MOD * inverse[half + 1] % MOD

    other = [0] * (n + 1)
    for a, b in ties:
        other[a] = b
        other[b] = a
    total = 1
    waiting = []
    free = [0]
    for peg in range(1, n + 1):
        mate = other[peg]
        if not mate:
            free[-1] += 1
        elif mate > peg:
            waiting.append(mate)
            free.append(0)  # viz: open
        else:
            if waiting.pop() != peg:
                return 0
            total = total * regions(free.pop()) % MOD  # viz: close
    return total * regions(free[0]) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    ties = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(count_tyings(n, ties))


main()
