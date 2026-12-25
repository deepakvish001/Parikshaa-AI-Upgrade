import random
import sys

# Args: seed n q hi kind
# kind: any, zeros (most cards empty), wide (almost the whole row)
#       cuts  = d lands on the first or last ticket of a card
#       runs  = long blocks of empty cards; many tabs have no tickets
#       huge  = wide tabs, d close to 10^18
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, hi, kind = A[1], A[2], A[3], A[4]
print(n, q)
w = arr(n, 0, hi)
if kind == "zeros":
    w = [x if rng.random() < 0.3 else 0 for x in w]
if kind == "runs":
    w = [x if (i // 500) % 4 == 0 else 0 for i, x in enumerate(w)]
total = [0]
for x in w:
    total.append(total[-1] + x)
print(*w)
for _ in range(q):
    if kind == "wide":
        l, r = rng.randint(1, max(1, n // 100)), rng.randint(n - n // 100, n)
        r = max(r, l)
        S = sum(w[l - 1:r]) if n < 100 else None
        d = rng.randint(10**14, 10**15) if S is None else rng.randint(0, 10**15)
    elif kind == "cuts":
        l = rng.randint(1, n // 2)
        r = rng.randint(n // 2 + 1, n)
        S = total[r] - total[l - 1]
        c = rng.randint(l, r)
        d = (total[c] - total[l - 1] - rng.randint(0, 1)) % max(1, S) + S * rng.randint(0, 3)
    elif kind == "runs":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 1200))
        d = rng.randint(0, 10**18)
    elif kind == "huge":
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        d = 10**18 - rng.randint(0, 1000)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        d = rng.randint(0, 10**18) if rng.random() < 0.5 else rng.randint(0, 40)
    print(l, r, d)
