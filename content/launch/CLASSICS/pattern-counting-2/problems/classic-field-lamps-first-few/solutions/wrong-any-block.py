import sys


def count_moments(n, order):
    # Return the number of neat moments.
    largest = 0
    smallest = n + 1
    neat = 0
    for step in range(1, n + 1):
        largest = max(largest, order[step - 1])
        smallest = min(smallest, order[step - 1])
        if largest - smallest + 1 == step:
            neat += 1
    return neat


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    order = [int(x) for x in data[1:n + 1]]
    print(count_moments(n, order))


main()
