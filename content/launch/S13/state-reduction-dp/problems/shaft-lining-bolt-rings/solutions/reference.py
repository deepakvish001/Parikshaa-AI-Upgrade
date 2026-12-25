import sys


def least_lining(n, k, price, rock):
    # price[1..k], rock[1..n-1]; index 0 is not used
    INF = 10**18
    primes = [p for p in range(2, k + 1) if all(p % q for q in range(2, int(p**0.5) + 1))]
    best = [None] * (k + 1)
    for size in range(k, 0, -1):
        parts = n // size
        row = [INF] * (parts + 1)  # row[t]: the lowest t * size metres, all lengths multiples of size
        row[0] = 0
        for p in primes:
            if p * size > k:
                break
            row[p::p] = map(min, row[p::p], best[p * size][1:])
        cost = price[size]
        row[1] = left = min(row[1], cost)
        depth = n - size
        for t in range(2, parts + 1):
            left += cost + rock[depth]
            depth -= size
            if row[t] < left:
                left = row[t]
            else:
                row[t] = left
        best[size] = row  # viz: size
    return best[1][n]


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n, k = data[:2]
    price = [0] + data[2:2 + k]
    rock = [0] + data[2 + k:]
    print(least_lining(n, k, price, rock))


main()
