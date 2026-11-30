# Args: seed n mode. Prints one test: "n", then the n box weights.
# Size: n = 8 * 10^4 weights of up to 10 digits is at most 880 KB, under the 900 KB cap.
# Removing box i is fair exactly when A[i - 1] + A[i] = A[n], where A is the prefix sum of
# +w at odd places and -w at even places. The modes below use that to plant fair boxes.
# Modes:
#   small  - weights 1..3, so many removals are fair by chance (the brute checks these)
#   random - weights 1..10^9 with nothing planted (the answer is almost always 0)
#   plant  - a walk on A kept near 0 that plants many fair boxes on purpose (A[n] is forced to 0)
#   run    - like plant, inside a run of equal weights: every removal in the run is then fair
#   max    - every weight 10^9
#   equal  - every weight the same random value
#   alt    - 2 values taking turns
#   wrap32 - large weights; for the last box, the 2 sides after removing it differ by exactly
#            2^32, so sums kept in 32-bit int look equal (they wrap to the same value)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**9


def coef(i, j):
    # How box j's weight enters (new odd - new even) after removing box i (1-based).
    if j == i:
        return 0
    place = j if j < i else j - 1
    return 1 if place % 2 == 1 else -1


def diff(w, i):
    return sum(coef(i, j) * w[j - 1] for j in range(1, n + 1))


def plant(w, i, frozen, hi):
    d = diff(w, i)
    order = [j for j in range(1, n + 1) if j != i and j not in frozen]
    rng.shuffle(order)
    for j in order:
        if d == 0:
            break
        c = coef(i, j)
        new = min(hi, max(1, w[j - 1] - c * d))
        d += c * (new - w[j - 1])
        w[j - 1] = new


if mode == "small":
    w = [rng.randint(1, 3) for _ in range(n)]
elif mode == "max":
    w = [TOP] * n
elif mode == "equal":
    w = [rng.randint(1, TOP)] * n
elif mode == "alt":
    a, b = rng.randint(1, TOP), rng.randint(1, TOP)
    w = [a if j % 2 == 0 else b for j in range(n)]
elif mode == "plant":
    # Removing box i is fair when A[i - 1] + A[i] = A[n]. Aim for A[n] = 0: keep A within hi of 0,
    # sometimes pick w[i] = sign * (0 - 2 * A[i - 1]) (a planted fair box), and choose the last 2
    # weights so that A[n] really ends at 0.
    hi = rng.choice([20, 1000, TOP])
    p = rng.choice([0.05, 0.2, 0.5]) if n > 1000 else rng.choice([0.5, 0.8, 1.0])
    w = None
    for _ in range(200):
        a, cur = 0, []
        for i in range(1, n + 1):
            sg = 1 if i % 2 == 1 else -1
            if i == n:
                x = sg * (0 - a)
            elif i == n - 1:
                goal = -(hi // 2) if n % 2 == 1 else hi // 2
                x = sg * (goal - a)
            else:
                x = sg * (0 - 2 * a)
                if not (1 <= x <= hi and rng.random() < p):
                    x = rng.randint(1, hi)
                    if abs(a + sg * x) > hi:
                        x = min(hi, max(1, sg * (rng.randint(-hi, hi) - a)))
            cur.append(x)
            a += sg * x
        if n >= 3 and all(1 <= x <= hi for x in cur):
            w = cur
            break
    if w is None:
        w = [rng.randint(1, hi) for _ in range(n)]
        plant(w, rng.randint(1, n), set(), hi)
elif mode == "run":
    hi = rng.choice([1000, TOP])
    w = [rng.randint(1, hi) for _ in range(n)]
    length = rng.randint(2, max(2, n // 4))
    start = rng.randint(1, max(1, n - length + 1))
    run = set(range(start, min(n, start + length - 1) + 1))
    x = rng.randint(1, hi)
    for j in run:
        w[j - 1] = x
    plant(w, rng.choice(sorted(run)), run, hi)
elif mode == "wrap32":
    # The first n - 1 boxes: odd places sum to exactly 2^32 more than even places.
    w = [rng.randint(TOP // 2, TOP) for _ in range(n)]
    m = n - 1
    target = 2**32
    d = sum(w[j] if j % 2 == 0 else -w[j] for j in range(m))
    for j in rng.sample(range(m), m):
        if d == target:
            break
        c = 1 if j % 2 == 0 else -1
        new = min(TOP, max(1, w[j] + c * (target - d)))
        d += c * (new - w[j])
        w[j] = new
else:
    w = [rng.randint(1, TOP) for _ in range(n)]
print(f"{n}\n{' '.join(map(str, w))}")
