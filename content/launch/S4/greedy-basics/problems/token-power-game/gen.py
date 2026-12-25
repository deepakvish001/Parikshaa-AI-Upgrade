# Args: seed n mode [V] [E]. Prints one test: "n E", then the n card values.
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^9. A test at both limits would be about
# 2.2 MB, over the 900 KB input cap, so the tests with n near 2 * 10^5 use values with at most 3 digits,
# and the tests with 10-digit values stop at 8 * 10^4 cards.
# mode (card values in 1..V, V defaults to 10^9; the energy E is given or chosen as below):
#   rand    - uniform values, E uniform in 0..V
#   poor    - uniform values, E a little above the cheapest card: turning cards down is needed
#   rich    - E at least the sum of all values (capped at 10^9): every card is played face up
#   broke   - E smaller than every card: the answer is 0
#   spread  - most cards cheap, a few very dear: selling 1 dear card buys many cheap ones
#   same    - every card has the same value
#   skew    - most cards dear, a few cheap: selling rarely pays
#   exact   - E is exactly the sum of the cheapest half of the cards (catches paying only when the energy
#             is strictly more than the card)
#   final   - many cards of value 1 that E just covers, then dear ones: the last card must stay unused
#             (catches turning down the last card)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
V = int(args[3]) if len(args) > 3 else 10**9
E_arg = int(args[4]) if len(args) > 4 else None
rng = random.Random(seed)
CAP = 10**9

if mode == "rand":
    a = [rng.randint(1, V) for _ in range(n)]
    e = rng.randint(0, V)
elif mode == "poor":
    a = [rng.randint(1, V) for _ in range(n)]
    e = min(a) + rng.randint(0, max(1, V // 20))
elif mode == "rich":
    a = [rng.randint(1, V) for _ in range(n)]
    e = min(CAP, sum(a) + rng.randint(0, 10))
elif mode == "broke":
    a = [rng.randint(2, V) for _ in range(n)]
    e = rng.randint(0, min(a) - 1)
elif mode == "spread":
    a = [rng.randint(1, max(1, V // 100)) if rng.random() < 0.9 else rng.randint(V // 2, V) for _ in range(n)]
    e = rng.randint(0, max(1, V // 50))
elif mode == "same":
    x = rng.randint(1, V)
    a = [x] * n
    e = rng.randint(0, 3 * x)
elif mode == "skew":
    a = [rng.randint(V // 2, V) if rng.random() < 0.9 else rng.randint(1, max(1, V // 100)) for _ in range(n)]
    e = rng.randint(0, V)
elif mode == "exact":
    a = [rng.randint(1, V) for _ in range(n)]
    e = sum(sorted(a)[: (n + 1) // 2])
elif mode == "final":
    k = max(1, n // 2)
    a = [1] * k + [rng.randint(max(1, V // 2), V) for _ in range(n - k)]
    rng.shuffle(a)
    e = k
else:
    raise SystemExit("unknown mode " + mode)
if E_arg is not None:
    e = E_arg
e = max(0, min(CAP, e))
sys.stdout.write(f"{n} {e}\n" + " ".join(map(str, a)) + "\n")
