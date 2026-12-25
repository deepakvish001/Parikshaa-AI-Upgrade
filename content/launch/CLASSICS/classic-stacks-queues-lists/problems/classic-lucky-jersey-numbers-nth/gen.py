import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
import heapq
pool = [p for p in range(2, 1000) if all(p % d for d in range(2, int(p**0.5) + 1))]
if kind == "one":
    primes = [rng.choice(pool[:4])]
elif kind == "two":
    primes = rng.sample(pool[:6], 2)
elif kind == "few":
    primes = rng.sample(pool[:6], rng.randint(2, 5))
elif kind == "big":
    primes = rng.sample(pool[-60:], rng.randint(2, 5))
elif kind == "ten":
    primes = pool[:10]
elif kind == "dozen":
    primes = pool[:15]
elif kind == "hundred":
    primes = pool[:100]
elif kind == "sparse":
    primes = [5, 7]
elif kind == "high":
    primes = pool[-100:]
else:
    primes = rng.sample(pool, 100)
primes = sorted(primes)


def build(limit, cap):
    lucky = [1]
    heap = [(p, p, 0) for p in primes]
    heapq.heapify(heap)
    while len(lucky) < limit:
        value, p, i = heapq.heappop(heap)
        if value >= cap:
            break
        if value != lucky[-1]:
            lucky.append(value)
        heapq.heappush(heap, (p * lucky[i + 1], p, i + 1))
    return len(lucky)


n = build(n, 200000 if n <= 60 else 2**31)
print(n, len(primes))
print(*primes)
