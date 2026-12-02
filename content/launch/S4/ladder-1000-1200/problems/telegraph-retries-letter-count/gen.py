# Args: seed t n m alpha smode pmode. Prints one test: t, then t messages.
# Size note: the statement allows the sums of n and of m up to 2 * 10^5 each, but 2 * 10^5 stop
# positions of up to 7 bytes, plus the letters, would pass the 900 KB test cap. So the tests with
# n = 2 * 10^5 use m up to 8 * 10^4.
# The budget of 2 * 10^5 letters and 2 * 10^5 tries is shared by the t messages: each message
# gets about n and m, cut so the totals stay inside the limits; every message has n >= 2, m >= 1.
# smode: random (first alpha letters), same (only a), cycle (a b c ... in turn)
# pmode: random (1..n-1), long (n-1), short (1..3), mid (near n / 2)
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, m, alpha = (int(x) for x in args[:5])
smode = args[5] if len(args) > 5 else "random"
pmode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:max(1, min(26, alpha))]
nleft, mleft = 200000, 200000
lines = [str(t)]
for case in range(t):
    rest = t - case - 1
    cn = max(2, min(n, nleft - 2 * rest))
    cm = max(1, min(m, mleft - rest))
    nleft -= cn
    mleft -= cm
    if smode == "same":
        s = "a" * cn
    elif smode == "cycle":
        s = "".join(letters[i % len(letters)] for i in range(cn))
    else:
        s = "".join(rng.choice(letters) for _ in range(cn))
    if pmode == "long":
        p = [cn - 1] * cm
    elif pmode == "short":
        p = [rng.randint(1, min(3, cn - 1)) for _ in range(cm)]
    elif pmode == "mid":
        p = [max(1, min(cn - 1, cn // 2 + rng.randint(-2, 2))) for _ in range(cm)]
    else:
        p = [rng.randint(1, cn - 1) for _ in range(cm)]
    lines.append(f"{cn} {cm}")
    lines.append(s)
    lines.append(" ".join(map(str, p)))
print("\n".join(lines))
