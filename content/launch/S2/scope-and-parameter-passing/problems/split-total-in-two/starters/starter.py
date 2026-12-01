import sys


def best_split(a):
    # Return two answers: the best k (1 <= k < len(a)) and its difference
    # |sum(a[0..k-1]) - sum(a[k..n-1])|. On a tie, return the smallest k.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best_k, best_diff = best_split(a)
    sys.stdout.write(str(best_k) + " " + str(best_diff) + "\n")


main()
