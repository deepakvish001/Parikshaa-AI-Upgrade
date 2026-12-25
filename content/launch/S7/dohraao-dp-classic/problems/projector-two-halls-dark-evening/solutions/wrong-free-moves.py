import sys


def most_earned(k, x, y):
    low = -10**18
    one = [x[0]] + [low] * k
    two = [y[0]] + [low] * k
    for i in range(1, len(x)):
        a, b = x[i], y[i]
        for used in range(k, 0, -1):
            p, q = one[used], two[used]
            one[used] = max(p, two[used - 1]) + a
            two[used] = max(q, one[used - 1]) + b
        one[0] += a
        two[0] += b
        best = max(max(one), max(two))  # viz: evening
    return max(max(one), max(two))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(most_earned(k, data[2:n + 2], data[n + 2:]))


main()
