import sys


RACKS = []
used_calls = 0


def ask(i, j):
    global used_calls
    used_calls += 1
    if used_calls > 2500:
        print("Too many questions")
        sys.exit(0)
    if not (1 <= i <= len(RACKS) and 1 <= j <= len(RACKS[i - 1])):
        print("No such tag")
        sys.exit(0)
    return RACKS[i - 1][j - 1]


def find_price(m, k, size):
    # Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
    # TODO: your code here
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[0], data[1]
    at = 2
    for _ in range(m):
        size = data[at]
        RACKS.append(data[at + 1:at + 1 + size])
        at += 1 + size
    # solve and print
    pass


main()
