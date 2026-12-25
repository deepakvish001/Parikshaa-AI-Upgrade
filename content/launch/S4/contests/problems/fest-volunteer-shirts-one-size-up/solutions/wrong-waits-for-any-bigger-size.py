import sys


def most_dressed(k, a, b):
    # a[i] volunteers and b[i] shirts of size i + 1. Return the most who get a shirt.
    total = 0
    waiting = 0
    for i in range(k):
        older = min(waiting, b[i])
        own = min(a[i], b[i] - older)
        total += older + own
        waiting = waiting - older + a[i] - own
    return total


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    a = [int(x) for x in data[1:k + 1]]
    b = [int(x) for x in data[k + 1:2 * k + 1]]
    print(most_dressed(k, a, b))


main()
