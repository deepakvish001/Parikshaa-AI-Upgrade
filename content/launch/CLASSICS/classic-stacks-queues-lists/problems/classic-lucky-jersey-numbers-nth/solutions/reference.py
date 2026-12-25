import sys


def nth_jersey(n, k, primes):
    # primes is a list of k primes. Return the n-th lucky number.
    lucky = [1]
    heap = [(p, p, 0) for p in primes]
    heapq.heapify(heap)
    while len(lucky) < n:
        value, p, i = heapq.heappop(heap)
        if value != lucky[-1]:
            lucky.append(value)  # viz: take
        heapq.heappush(heap, (p * lucky[i + 1], p, i + 1))
    return lucky[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(nth_jersey(n, k, data[2:2 + k]))


import heapq

main()
