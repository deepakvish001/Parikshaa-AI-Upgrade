# Args: seed n vlo vhi mode. Prints one test: n values in vlo..vhi and the cover W.
# Modes:
#   random  W is a random number between the smallest value and the total
#   exact   W is the total of a random set of consignments, so the answer is exactly W
#   none    W is smaller than every value: nothing fits, the answer is 0
#   all     W is at least the total: everything fits
#   half    W is about half the total and the values are close together, so many
#           sums sit just below and just above W
#   int     values in vlo..vhi (use about 10^9..2.1 * 10^9) and W at most 2147483647:
#           everything parses as a 32-bit int, but sums of several values pass 2^31
#   greedy  two equal consignments fill W exactly, one is just above half of W and the rest are
#           tiny: taking the most valuable first is wrong (values up to vhi)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vlo, vhi = int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

w = [rng.randint(vlo, vhi) for _ in range(n)]
total = sum(w)
if mode == "greedy":
    h = rng.randint(max(vlo, vhi // 2), vhi - 1)
    w = [h, h, h + 1] + [rng.randint(1, 1000) for _ in range(n - 3)]
    rng.shuffle(w)
    W = 2 * h
elif mode == "exact":
    pick = [x for x in w if rng.random() < 0.5] or [rng.choice(w)]
    W = sum(pick)
elif mode == "none":
    W = rng.randint(max(1, min(w) // 2), min(w) - 1) if min(w) > 1 else None
    if W is None:
        w = [x + 1 for x in w]
        W = 1
elif mode == "all":
    W = min(10**14, total + rng.randint(0, total))
elif mode == "half":
    W = total // 2 + rng.randint(-n, n)
elif mode == "int":
    W = rng.randint(2 * 10**9, 2147483647)
else:
    W = rng.randint(min(w), total)
W = max(1, min(W, 10**14))
print(n, W)
print(" ".join(map(str, w)))
