import sys


def paid_for(x, k):
    return x - x // (k + 1)


def total_paid(q, k, x):
    total = 0
    for i in range(q):
        total += paid_for(x[i], k)  # viz: order
    return total


def main():
    data = sys.stdin.read().split()
    q, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:2 + q]]
    print(total_paid(q, k, x))


main()
