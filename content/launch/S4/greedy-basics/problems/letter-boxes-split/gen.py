# Args: seed n mode k. Prints one test: n, then a string of n lowercase letters.
# mode:
#   rand   - every letter random from the first k letters of the alphabet (k = 1..26)
#   blocks - up to k parts (k <= 26); each part uses its own letters, its first letter is also
#            its last, so each part stays whole (the answer has exactly k parts, sizes random)
#   runs   - runs of 1 letter, each letter used once (aaa bbbb c ...): every run is a part
#   chain  - parts that overlap like a b a c b d c ...: everything joins into 1 part
#   tail   - random letters, and the string ends with its first letter: 1 part
#   trap   - k blocks; inside a block the first letter ends early but another letter reaches the
#            block's end (catches "a box ends where its first letter ends")
#   cross  - k blocks like x y y x ...: a letter closes inside the block while x is still open
#            (catches "cut when the current letter does not appear again")
#   ones   - k distinct letters each once, then the rest: the first k-1 parts have size 1
#   nest   - k (at most 13) blocks, each a mirror like a b c b c a with letters nested inside each
#            other (catches closing a box when the newest letter ends)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
k = int(args[3]) if len(args) > 3 else 26
rng = random.Random(seed)
ABC = string.ascii_lowercase


def split_sizes(total, parts, low):
    # parts sizes, each >= low, adding up to total
    parts = max(1, min(parts, total // low))
    cuts = sorted(rng.sample(range(1, total - low * parts + parts), parts - 1)) if parts > 1 else []
    raw = [b - a for a, b in zip([0] + cuts, cuts + [total - low * parts + parts])]
    return [x - 1 + low for x in raw]


def block(letters, size, kind):
    # one part of the given size that cannot be cut inside: its first letter is also its last
    if size == 1 or len(letters) == 1:
        return letters[0] * size
    a = letters[0]
    if kind == "trap" and size >= 4 and len(letters) >= 2:
        # a ... a b ... b: the first letter a ends early, b runs to the end, b also sits before
        # the last a so the block stays whole
        b = letters[1]
        mid = [rng.choice(letters[1:]) for _ in range(size - 4)]
        return a + b + "".join(mid) + a + b
    if kind == "cross" and size >= 4 and len(letters) >= 2:
        b = letters[1]
        mid = [rng.choice(letters) for _ in range(size - 4)]
        return a + b + b + "".join(mid) + a
    mid = [rng.choice(letters) for _ in range(size - 2)]
    return a + "".join(mid) + a


if mode == "rand":
    s = "".join(rng.choice(ABC[:k]) for _ in range(n))
elif mode in ("blocks", "trap", "cross"):
    sizes = split_sizes(n, k, 4 if mode != "blocks" else 1)
    pool = list(ABC)
    rng.shuffle(pool)
    per = max(1, 26 // len(sizes))
    parts = []
    for j, size in enumerate(sizes):
        letters = pool[j * per:(j + 1) * per] or [pool[j % 26]]
        parts.append(block(letters, size, mode))
    s = "".join(parts)
elif mode == "runs":
    sizes = split_sizes(n, min(k, 26), 1)
    pool = list(ABC)
    rng.shuffle(pool)
    s = "".join(pool[j] * size for j, size in enumerate(sizes))
elif mode == "chain":
    pool = list(ABC[:max(2, k)])
    rng.shuffle(pool)
    out = []
    j = 0
    while len(out) < n:
        out.append(pool[j % len(pool)])
        if len(out) < n:
            out.append(pool[(j + 1) % len(pool)])
        j += 1
    if n >= 2:
        out[-1] = out[0]
    s = "".join(out[:n])
elif mode == "tail":
    s = [rng.choice(ABC[:k]) for _ in range(n)]
    s[-1] = s[0]
    s = "".join(s)
elif mode == "ones":
    k = min(k, n, 26)
    pool = list(ABC)
    rng.shuffle(pool)
    head = pool[:k - 1]
    rest = pool[k - 1:]
    s = "".join(head) + "".join(rng.choice(rest) for _ in range(n - (k - 1)))
elif mode == "nest":
    sizes = split_sizes(n, min(k, 8), 6)
    pool = list(ABC)
    rng.shuffle(pool)
    per = 26 // len(sizes)
    parts = []
    for j, size in enumerate(sizes):
        ls = pool[j * per:(j + 1) * per][:3]
        if size < 2 * len(ls):
            parts.append(block(ls, size, "blocks"))
            continue
        # a b c <only c> c b a
        inner = ls[-1]
        parts.append("".join(ls) + inner * (size - 2 * len(ls)) + "".join(reversed(ls)))
    s = "".join(parts)
else:
    raise SystemExit("unknown mode " + mode)

assert len(s) == n
sys.stdout.write(f"{n}\n{s}\n")
