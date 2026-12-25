import sys


def friendly_stretches(c):
    # Return the number of friendly blocks.
    top = max(c) + 1
    mu = [0] * top
    divisors = [[] for _ in range(top)]
    mu[1] = 1
    for d in range(1, top):
        for m in range(2 * d, top, d):
            mu[m] -= mu[d]
        if mu[d]:
            for m in range(d, top, d):
                divisors[m].append((d, mu[d]))
    count = [0] * top
    left = 0
    total = 0
    for right, x in enumerate(c):
        mine = divisors[x]
        while True:
            coprime = 0
            for d, sign in mine:
                coprime += sign * count[d]
            if coprime == 0:
                break
            for d, _ in divisors[c[left]]:
                count[d] -= 1
            left += 1
        for d, _ in mine:
            count[d] += 1
        total += right - left + 1  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(friendly_stretches(data[1:]))


main()
