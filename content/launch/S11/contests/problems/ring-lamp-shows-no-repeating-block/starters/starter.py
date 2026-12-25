M = 1000000007


def lucas(m):
    a, b = 0, 1
    for bit in bin(m)[2:]:
        a, b = a * (2 * b - a) % M, (a * a + b * b) % M
        if bit == "1":
            a, b = b, (a + b) % M
    return (2 * b - a) % M


def count_shows(n):
    # Return the number of safe shows that are not dull, modulo M.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
