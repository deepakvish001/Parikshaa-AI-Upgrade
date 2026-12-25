def rings_up_to(s, k, x):
    # how many rings happen at minutes <= x
    if x < s:
        return 0
    return (x - s) // k + 1


def count_bells(s, k, low, high):
    # the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
