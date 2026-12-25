import sys


def count_without(a):
    # Return a list: the count when guest i stays home, for every i.
    mod = 1000000007
    n = len(a)
    order = sorted(range(n), key=a.__getitem__)
    after = [1] * (n + 1)
    for p in range(n - 1, -1, -1):
        after[p] = after[p + 1] * max(0, a[order[p]] - p + 1) % mod
    answer = [0] * n
    if any(a[order[p]] <= p for p in range(n)):
        return answer
    before = 1
    for p, guest in enumerate(order):
        answer[guest] = before * after[p + 1] % mod  # viz: guest
        before = before * max(0, a[guest] - p) % mod
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*count_without(data[1:]))


main()
