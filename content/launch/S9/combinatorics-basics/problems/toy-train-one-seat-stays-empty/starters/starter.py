MOD = 1000000007


def part(seats, kids):
    if kids == 0:
        return 1
    return (seats + 1 - kids) * pow(seats + 1, kids - 1, MOD) % MOD


def count_lists(s, c, x):
    # Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
