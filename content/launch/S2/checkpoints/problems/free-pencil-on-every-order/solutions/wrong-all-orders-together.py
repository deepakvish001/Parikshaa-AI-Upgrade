import sys


def paid_for(x, k):
    return x - x // (k + 1)


def total_paid(q, k, x):
    return paid_for(sum(x), k)


def main():
    data = sys.stdin.read().split()
    q, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:2 + q]]
    print(total_paid(q, k, x))


main()
