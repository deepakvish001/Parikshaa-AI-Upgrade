import sys


def stats(a):
    # One pass gives both answers: the sum and how many values are even.
    total = 0
    evens = 0
    for x in a:
        total += x  # viz: add
        if x % 2 == 0:
            evens += 1  # viz: even
    return total, evens


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total, evens = stats(a)
    sys.stdout.write(str(total) + " " + str(evens) + "\n")


main()
