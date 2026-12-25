import sys


def best_sum(k, a):
    total = sum(a)
    if total % k == 0:
        return total
    fit = [x for x in a if x % k == total % k]
    return total - min(fit) if fit else 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_sum(data[1], data[2:]))


main()
