import sys


def top_two_sum(a):
    # Start from boxes 0 and 1: the bigger is first, the other is second.
    # A repeat of the top score is a different player, so it can be second.
    if a[1] > a[0]:
        first, second = a[1], a[0]
    else:
        first, second = a[0], a[1]
    for i in range(2, len(a)):
        if a[i] > first:  # viz: look
            second = first
            first = a[i]  # viz: new-top
        elif a[i] > second:
            second = a[i]  # viz: new-second
    return first + second


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(top_two_sum(a)) + "\n")


main()
