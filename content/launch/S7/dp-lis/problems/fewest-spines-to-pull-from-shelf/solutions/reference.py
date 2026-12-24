import sys


def books_to_pull(n, t):
    # Return the smallest number of books to pull off.
    keep = [1] * n
    for i in range(n):
        for j in range(i):
            if t[j] <= t[i] and keep[j] + 1 > keep[i]:
                keep[i] = keep[j] + 1  # viz: grow
    return n - max(keep)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:]]
    print(books_to_pull(n, t))


main()
