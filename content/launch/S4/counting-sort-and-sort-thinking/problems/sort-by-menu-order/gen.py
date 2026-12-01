# Args: seed n m maxv mode. Prints one test: "n m", the n ordered dish codes, then the m
# distinct menu codes.
# Size note: the statement allows n, m up to 10^5 and codes up to 10^9, but 2 * 10^5 codes of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use codes up to 99999
# (at most 6 bytes) and m up to 3 * 10^4, and the tests with codes near 10^9 use n up to
# 4 * 10^4 and m up to 2 * 10^4.
# Modes:
#   mix     - 70% of the orders are menu dishes, the rest random codes
#   allin   - every order is a menu dish
#   nonein  - no order is a menu dish
#   fewdish - the orders use only 5 different codes (many repeats), some on the menu
#   revmenu - like mix, but the menu is in decreasing code order
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mix"
rng = random.Random(seed)

b = rng.sample(range(1, maxv + 1), m)
on = set(b)
if mode == "revmenu":
    b.sort(reverse=True)


def off_code():
    while True:
        x = rng.randint(1, maxv)
        if x not in on:
            return x


if mode == "allin":
    a = [rng.choice(b) for _ in range(n)]
elif mode == "nonein":
    a = [off_code() for _ in range(n)]
elif mode == "fewdish":
    pool = [rng.choice(b) for _ in range(3)] + [off_code(), off_code()]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.choice(b) if rng.random() < 0.7 else rng.randint(1, maxv) for _ in range(n)]
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
