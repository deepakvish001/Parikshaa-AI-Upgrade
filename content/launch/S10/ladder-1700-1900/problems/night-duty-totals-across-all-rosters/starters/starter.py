M = 998244353


def multiply(x, y):
    columns = list(zip(*y))
    return [[sum(a * b for a, b in zip(row, col)) % M for col in columns] for row in x]


def night_totals(D, A, fixed):
    # TODO: your code here
    return 0, 0


def main():
    # read the input, solve, print
    pass


main()
