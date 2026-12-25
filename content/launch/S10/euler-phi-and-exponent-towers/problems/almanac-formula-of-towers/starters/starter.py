def phi_of(n):
    result = n
    p = 2
    while p * p <= n:
        if n % p == 0:
            result -= result // p
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        result -= result // n
    return result


def almanac_value(m, tokens):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
