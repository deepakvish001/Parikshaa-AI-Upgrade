from operator import mul

MOD = 1000000007


def times(x, y):
    cols = list(zip(*y))
    return [[sum(map(mul, row, col)) % MOD for col in cols] for row in x]


def count_routes(n, trails, s, t, steps):
    # trails is a list of (a, b), posts are 1-based. Return the number of routes modulo MOD.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
