# Args: seed plo phi k. The right PIN p is random in plo..phi.
# k = 0: 3 wrong tries. k = 1, 2 or 3: k - 1 wrong tries, then the right one. k = -1: k is random in 0..3.
# A wrong try is either a random PIN or one close to p (p + 1, p - 1, or 2 digits swapped).
import random
import sys

args = sys.stdin.readline().split()
seed, plo, phi, k = (int(x) for x in args[:4])
rng = random.Random(seed)
p = rng.randint(plo, phi)
if k == -1:
    k = rng.randint(0, 3)


def wrong_try():
    while True:
        r = rng.randint(0, 3)
        if r == 0:
            a = p + 1
        elif r == 1:
            a = p - 1
        elif r == 2:
            s = list(str(p))
            i, j = rng.sample(range(4), 2)
            s[i], s[j] = s[j], s[i]
            a = int("".join(s))
        else:
            a = rng.randint(1000, 9999)
        if 1000 <= a <= 9999 and a != p:
            return a


tries = [wrong_try() for _ in range(3)] if k == 0 else [wrong_try() for _ in range(k - 1)] + [p]
print(p)
for a in tries:
    print(a)
