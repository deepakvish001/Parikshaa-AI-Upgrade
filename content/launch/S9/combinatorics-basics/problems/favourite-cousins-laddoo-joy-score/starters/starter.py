MOD = 1000000007
TOP = 2000001
fact = [1] * TOP
inv_fact = [1] * TOP


def build():
    for i in range(2, TOP):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact[TOP - 1] = pow(fact[TOP - 1], MOD - 2, MOD)
    for i in range(TOP - 1, 2, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD


def total_joy(n, k, m):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
