import random
import sys

# Args: seed n rounds kind
# kind: random, one (all draws 1: one big circle), near (i or i-1)
#       primes = circles of lengths 2, 3, 5, 7, ... (their lcm is astronomically large)
#       sevens = circles of length 7 only
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, rounds, kind = A[1], A[2], A[3]
print(n, rounds)
if n > 1:
    if kind == "random":
        print(*[rng.randint(1, i) for i in range(n, 1, -1)])
    elif kind == "one":
        print(*[1 for i in range(n, 1, -1)])
    elif kind == "primes" or kind == "sevens":
        lengths, left, c = [], n, 2
        while left:
            if kind == "sevens":
                c = 7
            elif any(c % x == 0 for x in range(2, int(c ** 0.5) + 1)):
                c += 1
                continue
            take = min(c, left)
            lengths.append(take)
            left -= take
            c += 1
        seats = list(range(1, n + 1))
        rng.shuffle(seats)
        target = [0] * (n + 1)
        first = 0
        for size in lengths:
            part = seats[first:first + size]
            first += size
            for x in range(size):
                target[part[x]] = part[(x + 1) % size]
        have = list(range(n + 1))
        where = list(range(n + 1))
        draws = []
        for i in range(n, 1, -1):
            j = where[target[i]]
            draws.append(j)
            u, v = have[i], have[j]
            have[i], have[j] = v, u
            where[v], where[u] = i, j
        print(*draws)
    else:
        print(*[rng.randint(max(1, i - 1), i) for i in range(n, 1, -1)])
