import sys


def longest_wait(beats):
    top = max(beats) + 1
    mu = [0] * top
    mu[1] = 1
    divisors = [[] for _ in range(top)]
    for d in range(1, top):
        for x in range(2 * d, top, d):
            mu[x] -= mu[d]
        if mu[d]:
            for x in range(d, top, d):
                divisors[x].append(d)
    n = len(beats)
    count = [0] * top
    for x in beats[1:]:
        for d in divisors[x]:
            count[d] += 1

    def drop(position):
        for d in divisors[beats[position]]:
            count[d] -= 1

    from math import gcd
    ends = [j for j in range(1, n) if gcd(beats[0], beats[j]) == 1] + [n - 1 - i for i in range(n - 1) if gcd(beats[i], beats[-1]) == 1]
    return max(ends, default=-1)
    best = 0
    for i in range(n):
        while i + best + 1 < n and sum(mu[d] * count[d] for d in divisors[beats[i]]) > 0:
            drop(i + best + 1)  # viz: grow
            best += 1
        if i + best + 1 < n:
            drop(i + best + 1)  # viz: slide
    return best if best else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_wait(data[1:1 + data[0]]))


main()
