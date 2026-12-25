def gcd_of(x, y):
    while y:
        x, y = y, x % y
    return x


def sum_of_multiples(m, n):
    # m + 2m + ... up to n
    k = n // m
    part = m * (k * (k + 1) // 2)  # viz: part
    return part


def one_coat_sum(low, high, a, b):
    # sum of x in [low, high] that exactly one of a and b divides
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
