import sys


def count_moments(n, order):
    # Return the number of neat moments.
    mix = 0
    neat = 0
    for step in range(1, n + 1):
        mix ^= order[step - 1] ^ step
        if mix == 0:
            neat += 1
    return neat


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    order = [int(x) for x in data[1:n + 1]]
    print(count_moments(n, order))


main()
