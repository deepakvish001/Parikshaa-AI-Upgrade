import sys


def factors(x, spf):
    while x > 1:
        p = spf[x]
        e = 0
        while x % p == 0:
            x //= p
            e += 1
        yield p, e


def best_switch(n, a):
    # a[0..n-1] are the beep intervals. Return (machine number from 1, L / L').
    top = max(a)
    spf = list(range(top + 1))
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    first = [0] * (top + 1)
    second = [0] * (top + 1)
    for x in a:
        for p, e in factors(x, spf):
            if e > first[p]:
                second[p] = first[p]
                first[p] = e
            elif e > second[p]:
                second[p] = e
    machine, best = 1, 1
    for i in range(n):
        value = 1
        for p, e in factors(a[i], spf):
            if e == first[p] and second[p] == 0:
                value *= p ** (e - second[p])
        if value > best:  # viz: judge
            machine, best = i + 1, value
    return machine, best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    print(*best_switch(n, a))


main()
