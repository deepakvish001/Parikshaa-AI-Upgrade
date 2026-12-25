import sys


def first_unsold(n, k, sale):
    sold = [0] * (k + 1)
    for i in range(n):
        sold[sale[i]] = 1  # viz: mark
    top = max(sale)
    return top + 1 if top < k else 0


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, k = data[0], data[1]
    print(first_unsold(n, k, data[2:2 + n]))


main()
