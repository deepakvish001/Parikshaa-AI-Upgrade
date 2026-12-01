import sys


def count_ways(w, x):
    # Return how many ways to place the weights (right pan, dal pan or box) so that x grams of dal balance.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n = int(data[0])
    x = int(data[1])
    w = [int(v) for v in data[2:2 + n]]
    print(count_ways(w, x))


main()
