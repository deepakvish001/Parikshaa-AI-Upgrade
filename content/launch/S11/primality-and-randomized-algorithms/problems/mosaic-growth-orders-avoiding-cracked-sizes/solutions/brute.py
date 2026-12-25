import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b = data[0], data[1]
    cracked = set(data[2:2 + b])
    low, high = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            low.append(i)
            if i != n // i:
                high.append(n // i)
        i += 1
    divisors = low + high[::-1]

    def prime(v):
        p = 2
        while p * p <= v:
            if v % p == 0:
                return False
            p += 1
        return v > 1

    steps = [p for p in divisors if prime(p)]
    ways = {}
    for d in divisors:
        if d in cracked:
            ways[d] = 0
        elif d == 1:
            ways[d] = 1
        else:
            ways[d] = sum(ways[d // p] for p in steps if d % p == 0) % 1000000007
    print(ways[n])


main()
