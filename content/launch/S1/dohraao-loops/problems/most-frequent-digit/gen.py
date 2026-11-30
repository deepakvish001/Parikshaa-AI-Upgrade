# Args: seed llo lhi k. Prints a ticket number with llo..lhi digits, all taken from k random digits
# (a small k gives many repeats and ties). A length of 19 prints 10^18, the largest ticket.
import random
import sys

args = sys.stdin.readline().split()
seed, llo, lhi, k = (int(x) for x in args[:4])
rng = random.Random(seed)
length = rng.randint(llo, lhi)
if length >= 19:
    print(10 ** 18)
else:
    pool = rng.sample(range(10), k)
    first = [x for x in pool if x != 0]
    if not first:
        print(0)
    else:
        digits = [rng.choice(first)] + [rng.choice(pool) for _ in range(length - 1)]
        print("".join(str(x) for x in digits))
