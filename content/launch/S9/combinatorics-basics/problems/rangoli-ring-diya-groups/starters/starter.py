MOD = 1000000007
TOP = 1000001
fact = [1] * TOP
inv_fact = [1] * TOP
inverse = [1] * TOP


def build():
    for i in range(2, TOP):
        inverse[i] = (MOD - MOD // i) * inverse[MOD % i] % MOD
        fact[i] = fact[i - 1] * i % MOD
        inv_fact[i] = inv_fact[i - 1] * inverse[i] % MOD


def choose(a, b):
    if b < 0 or b > a:
        return 0
    return fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD


def count_rings(n, m, b):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
