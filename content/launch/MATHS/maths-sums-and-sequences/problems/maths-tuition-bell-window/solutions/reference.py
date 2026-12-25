import sys


def rings_up_to(s, k, x):
    # how many rings happen at minutes <= x
    if x < s:
        return 0
    return (x - s) // k + 1


def count_bells(s, k, low, high):
    # the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
    return rings_up_to(s, k, high) - rings_up_to(s, k, low - 1)


def main():
    data = sys.stdin.read().split()
    s, k, q = int(data[0]), int(data[1]), int(data[2])
    answers = []
    for i in range(q):
        low, high = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        answers.append(count_bells(s, k, low, high))  # viz: period
    for x in answers:
        print(x)


main()
