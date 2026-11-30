# Args: seed klo khi mode. Picks a random k in klo..khi and T = 1 + 2 + ... + k = k * (k + 1) / 2.
# mode 0: a random n between T and the next triangle number (mostly NO); mode 1: n = T exactly (YES);
# mode 2: n = T - 1 or T + 1 (NO, right next to a YES). n is kept in 1..10^12.
import random
import sys

args = sys.stdin.readline().split()
seed, klo, khi, mode = (int(x) for x in args[:4])
rng = random.Random(seed)
k = rng.randint(klo, khi)
t = k * (k + 1) // 2
if mode == 1:
    n = t
elif mode == 2:
    n = t + rng.choice([-1, 1])
else:
    n = rng.randint(t, t + k)
n = max(1, min(n, 10 ** 12))
print(n)
