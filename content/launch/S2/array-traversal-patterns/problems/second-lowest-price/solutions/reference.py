import sys

NO_PRICE = sys.maxsize  # the same value as LLONG_MAX: bigger than every real price


def second_lowest(a):
    # first: the lowest price so far. second: the lowest price strictly above first.
    first = NO_PRICE
    second = NO_PRICE
    for i in range(len(a)):
        x = a[i]
        if x < first:
            second = first
            first = x  # viz: new-first
        elif x > first and x < second:
            second = x  # viz: new-second
    if second == NO_PRICE:
        return -1  # viz: none
    return second  # viz: answer


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    answer = second_lowest(a)
    sys.stdout.write(("NONE" if answer == -1 else str(answer)) + "\n")


main()
