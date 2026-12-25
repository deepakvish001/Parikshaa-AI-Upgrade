import sys


def arrange(n):
    # Return a list with 1..n, each once, in a fair order.
    row = [1]
    size = 1
    while size < n:
        grown = []
        for x in row:
            if 2 * x - 1 <= n:
                grown.append(2 * x - 1)  # viz: odd
        for x in row:
            if 2 * x <= n:
                grown.append(2 * x)  # viz: even
        row = grown
        size *= 2
    return row


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        print(*arrange(int(word)))


main()
