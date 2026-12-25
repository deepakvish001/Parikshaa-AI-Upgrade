# Args: seed n maxc mode. Prints one test: n murals "l r" with 0 <= l < r <= maxc, all pairs distinct.
# Modes:
#   random  any murals
#   short   short murals (few are inside each other)
#   chain   murals nested like an onion, then shuffled (answers n-1, n-2, ..., 0)
#   samel   many murals share a left end (the tie order matters)
#   samer   many murals share a right end (<= not <)
#   mixed   groups that share both ends with different partners
#   stairs  equal-length murals shifted by 1 m, then shuffled: none inside another, and the right
#           ends rise with the left ends (an unbalanced search tree turns into a list)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxc = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
seen = set()
out = []


def add(a, b):
    if 0 <= a < b <= maxc and (a, b) not in seen:
        seen.add((a, b))
        out.append((a, b))
        return True
    return False


assert mode != "chain" or maxc >= 2 * n, "chain needs maxc >= 2n"
if mode == "stairs":
    for k in range(n):
        add(k, k + maxc - n)
elif mode == "chain":
    k = 0
    while len(out) < n:
        add(k, maxc - k)
        k += 1
else:
    # enough shared ends that n different pairs exist: each shared end has at least maxc / 2 partners
    groups = max(5, 4 * n // maxc + 1)
    ls = [rng.randint(0, maxc // 2) for _ in range(groups)]
    rs = [rng.randint(maxc - maxc // 2, maxc) for _ in range(groups)]
    while len(out) < n:
        if mode == "short":
            a = rng.randint(0, maxc - 1)
            b = min(maxc, a + rng.randint(1, max(1, maxc // 200)))
        elif mode == "samel":
            a = rng.choice(ls)
            b = rng.randint(a + 1, maxc)
        elif mode == "samer":
            b = rng.choice(rs)
            a = rng.randint(0, b - 1)
        elif mode == "mixed":
            if rng.random() < 0.5:
                a = rng.choice(ls)
                b = rng.randint(a + 1, maxc)
            else:
                b = rng.choice(rs)
                a = rng.randint(0, b - 1)
        else:
            a, b = sorted(rng.sample(range(0, maxc + 1), 2))
        add(a, b)
rng.shuffle(out)
print(n)
print("\n".join(f"{a} {b}" for a, b in out))
