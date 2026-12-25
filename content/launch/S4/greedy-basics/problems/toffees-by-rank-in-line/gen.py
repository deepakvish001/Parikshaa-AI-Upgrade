# Args: seed n mode V. Prints one test: n, then the marks of the n children, front to back.
# All marks are in 0..V (V <= 10^6). The longest tests have 10^5 children with up to 7-digit
# marks, about 800 KB, under the 900 KB cap.
# mode:
#   rand     - random marks in 0..V
#   inc      - strictly rising marks (the largest total, n(n + 1) / 2; breaks a 32-bit total)
#   dec      - strictly falling marks (needs the right-to-left pass; slow for fix-until-stable)
#   mountain - rising, then falling, with the peak at a random place
#   valley   - falling, then rising
#   equal    - every child has the same marks (the answer is n)
#   few      - random marks in 0..2: many equal neighbours
#   saw      - long rising and falling runs of random lengths up to n / 2
#   zigzag   - up, down, up, down, ...
#   plateau  - rising runs with flat steps (equal neighbours inside a slope)
#   steps    - long falling and rising runs with equal neighbours inside them (catches carrying the
#              count across a tie)
#   cliff    - short rises, each followed by a long fall (the peak needs the larger of its 2 sides)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 10**6
rng = random.Random(seed)


def rising(k, lo=0, hi=None):
    hi = V if hi is None else hi
    return sorted(rng.sample(range(lo, hi + 1), k))


if mode == "rand":
    m = [rng.randint(0, V) for _ in range(n)]
elif mode == "inc":
    m = rising(n)
elif mode == "dec":
    m = rising(n)[::-1]
elif mode == "mountain":
    p = rng.randint(1, n)
    up = rising(p - 1, 0, V - 1) + [V]
    down = sorted(rng.sample(range(0, V), n - p), reverse=True)
    m = up + down
elif mode == "valley":
    p = rng.randint(1, n)
    down = rising(p)[::-1]
    up = rising(n - p)
    m = down + up
elif mode == "equal":
    v = rng.randint(0, V)
    m = [v] * n
elif mode == "few":
    m = [rng.randint(0, 2) for _ in range(n)]
elif mode == "saw":
    m = []
    up = rng.random() < 0.5
    while len(m) < n:
        k = min(n - len(m), rng.randint(1, max(1, n // 2)))
        run = rising(k)
        m.extend(run if up else run[::-1])
        up = not up
elif mode == "zigzag":
    m = [rng.randint(V // 2, V) if i % 2 == 0 else rng.randint(0, V // 2 - 1) for i in range(n)]
elif mode == "plateau":
    m = []
    v = 0
    for _ in range(n):
        if rng.random() < 0.7:
            v = min(V, v + rng.randint(1, 3))
        m.append(v)
elif mode == "steps":
    m = []
    v = V // 2
    d = rng.choice([1, -1])
    while len(m) < n:
        for _ in range(rng.randint(2, max(2, n // 100))):
            if rng.random() < 0.7:
                v = max(0, min(V, v + d))
            m.append(v)
        d = -d
    m = m[:n]
elif mode == "cliff":
    m = []
    while len(m) < n:
        up = rng.randint(2, 6)
        down = rng.randint(20, 200)
        m.extend(range(up))
        m.extend(range(down, 0, -1))
    m = [min(V, x) for x in m[:n]]
else:
    raise SystemExit("unknown mode " + mode)

assert len(m) == n and all(0 <= x <= V for x in m)
sys.stdout.write(f"{n}\n" + " ".join(map(str, m)) + "\n")
