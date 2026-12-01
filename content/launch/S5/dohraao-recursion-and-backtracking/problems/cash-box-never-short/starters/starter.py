import sys


def count_orders(a, c):
    # Return (the number of different lists of amounts that never make the box short,
    #         the first such list in dictionary order, or [] if there is none).
    # TODO: your code here
    return 0, []


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n, c = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    count, first = count_orders(a, c)
    print(count)
    if count > 0:
        print(" ".join(map(str, first)))


main()
