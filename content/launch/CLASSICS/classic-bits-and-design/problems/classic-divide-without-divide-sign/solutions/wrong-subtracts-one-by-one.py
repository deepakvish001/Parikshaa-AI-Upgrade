import sys


def full_shares(a, b):
    # Return a / b cut toward zero, with no * / or % .
    left, part = abs(a), abs(b)
    q = 0
    while left >= part:
        left -= part
        q += 1
    if (a < 0) != (b < 0):
        q = -q
    return min(q, 2147483647)


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        print(full_shares(int(data[2 * k + 1]), int(data[2 * k + 2])))


main()
