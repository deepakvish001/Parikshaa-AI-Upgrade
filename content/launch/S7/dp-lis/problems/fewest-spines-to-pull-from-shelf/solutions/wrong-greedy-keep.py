import sys


def books_to_pull(n, t):
    # Return the smallest number of books to pull off.
    last, kept = 0, 0
    for x in t:
        if x >= last:
            last, kept = x, kept + 1
    return n - kept


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:]]
    print(books_to_pull(n, t))


main()
