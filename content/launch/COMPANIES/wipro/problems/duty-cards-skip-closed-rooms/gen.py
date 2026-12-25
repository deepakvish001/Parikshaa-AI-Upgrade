import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


seed, kind = A[0], A[1]
def show(n, k, cards, closed):
    print(n, k)
    print(*cards)
    print(*closed)
if kind in ('random', 'shut', 'open', 'one', 'turns', 'zero'):
    n = rng.randint(1, 12)
    k = rng.randint(0, 40)
    cards = arr(n, 1, 5 if seed % 2 else 100)
    closed = arr(n, 0, 1)
    if kind == 'shut':
        closed = [1] * n
    elif kind == 'open':
        closed = [0] * n
    elif kind == 'one':
        closed = [1] * n
        closed[rng.randrange(n)] = 0
    elif kind == 'turns':
        k = max(1, n - sum(closed)) * rng.randint(1, 4)
    elif kind == 'zero':
        k = 0
    show(n, k, cards, closed)
else:
    n = 2 * 10**5 if kind == 'allopen' else 10**5
    cards = arr(n, 1, 9 if kind == 'allopen' else 99999)
    for i in rng.sample(range(n), 2000):
        cards[i] = 10**9 - rng.randint(0, 5)
    k = rng.randint(10**14, 10**15)
    if kind == 'big':
        closed = arr(n, 0, 1)
    elif kind == 'allopen':
        closed = [0] * n
        k = 10**15 - seed % 3
    elif kind == 'allshut':
        closed = [1] * n
    elif kind == 'few':
        closed = [1] * n
        for i in rng.sample(range(n), 7):
            closed[i] = 0
    elif kind == 'ends':
        closed = [1] * n
        closed[0] = closed[-1] = 0
        k = 10**15 - 1
    show(n, k, cards, closed)
