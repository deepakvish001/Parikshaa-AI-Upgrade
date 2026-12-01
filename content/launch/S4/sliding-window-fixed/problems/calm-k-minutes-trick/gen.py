# Args: seed n k maxv mode. Prints one test: "n k", then c[1..n] (customers per minute), then t[1..n] (1 = sleepy).
# Size note: the statement allows n up to 2 * 10^5 and c[i] up to 10^9, but 2 * 10^5 values of 11 bytes
# plus 2 * 10^5 flags of 2 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use
# maxv = 9 (2 bytes per value, about 800 KB in all), and the tests with values up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random    - c uniform in 0..maxv, each minute sleepy with probability 1/2
#   alltired  - every minute is sleepy (the base is 0, the answer is the best window of c)
#   noalert   - no minute is sleepy (the chai rescues nobody, the answer is the sum of c)
#   happybig  - alert minutes carry maxv customers, sleepy ones small counts: a window over every
#               customer picks the wrong place (catches "window of all customers")
#   latebest  - few sleepy minutes early, a block of sleepy maxv minutes near the end
#               (catches "window starts at the first sleepy minute")
#   zero      - every c is 0, the answer is 0
#   sparse    - sleepy with probability 1/10
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
small = max(1, maxv // 5)

if mode == "alltired":
    c = [rng.randint(0, maxv) for _ in range(n)]
    t = [1] * n
elif mode == "noalert":
    c = [rng.randint(0, maxv) for _ in range(n)]
    t = [0] * n
elif mode == "happybig":
    t = [rng.randint(0, 1) for _ in range(n)]
    c = [maxv if t[i] == 0 else rng.randint(0, small) for i in range(n)]
elif mode == "latebest":
    t = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
    t[0] = 1
    c = [rng.randint(0, small) for _ in range(n)]
    for i in range(n - k, n):
        t[i] = 1
        c[i] = maxv
elif mode == "zero":
    c = [0] * n
    t = [rng.randint(0, 1) for _ in range(n)]
elif mode == "sparse":
    c = [rng.randint(0, maxv) for _ in range(n)]
    t = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
else:
    c = [rng.randint(0, maxv) for _ in range(n)]
    t = [rng.randint(0, 1) for _ in range(n)]
print(n, k)
print(" ".join(map(str, c)))
print(" ".join(map(str, t)))
