# Args: seed n q T K mode. Prints one test: "n q", the n taken locker numbers, then q lines with 1 k each.
# Size note: the stated limits are n, q <= 2 * 10^5 and numbers up to 10^18, but 2 * 10^5 numbers of 19
# digits are far over the 900 KB input cap. So the tests with n or q near 2 * 10^5 use numbers of 1 to 3
# digits, the tests with numbers near 10^18 have at most a few thousand of them, and the large mixed
# tests stop at about 6 * 10^4 taken numbers and 4 * 10^4 questions.
# mode (the taken numbers, from 1..T; k is from 1..K):
#   uni   - n numbers uniform in 1..T (repeats happen when T is small)
#   rep   - about n / 2 different numbers, each written 1 to 3 times, shuffled
#   block - every number 1..T is taken (T <= n), the rest of the n entries repeat them
#   edgeask - runs of taken numbers with gaps of 1 to 3 (within 1..T), and every k is the number of free
#           lockers below some taken one, give or take 1 (catches an off-by-one in the binary search)
#   top   - numbers uniform in T - 10n .. T, and every k in K - 10q .. K (the largest numbers)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, T, K = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "uni"
rng = random.Random(seed)

if mode == "uni":
    t = [rng.randint(1, T) for _ in range(n)]
elif mode == "rep":
    pool = [rng.randint(1, T) for _ in range(max(1, n // 2))]
    t = []
    while len(t) < n:
        t.extend([rng.choice(pool)] * rng.randint(1, 3))
    t = t[:n]
elif mode == "block":
    t = list(range(1, T + 1)) + [rng.randint(1, T) for _ in range(n - T)]
elif mode == "top":
    t = [rng.randint(max(1, T - 10 * n), T) for _ in range(n)]
elif mode == "edgeask":
    taken, cur = [], 1
    while len(taken) < max(1, (2 * n) // 3) and cur <= T:
        taken.append(cur)
        cur += 1 if rng.random() < 0.7 else rng.randint(2, 4)
    t = (taken + [rng.choice(taken) for _ in range(n - len(taken))])[:n]
else:
    raise SystemExit("unknown mode " + mode)
rng.shuffle(t)

if mode == "top":
    ks = [rng.randint(max(1, K - 10 * q), K) for _ in range(q)]
elif mode == "edgeask":
    ks = []
    for _ in range(q):
        i = rng.randrange(len(taken))
        ks.append(max(1, min(K, taken[i] - 1 - i + rng.randint(-1, 1))))
else:
    ks = [rng.randint(1, K) for _ in range(q)]

sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, t)) + "\n" + "\n".join(map(str, ks)) + "\n")
