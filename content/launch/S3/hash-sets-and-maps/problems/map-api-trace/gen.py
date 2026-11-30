# Args: seed q mode. Prints one test: q, then 1 operation per line. The last operation is size.
# Modes:
#   small    - keys from a pool of 4 short keys, every operation equally likely (the brute checks these)
#   random   - a pool of about q / 8 keys of 1..8 letters, a mix of all 5 operations
#   missing  - many get and del on keys never set, with size often: catches reads that insert
#   incnew   - mostly inc on new keys, and set / get on them
#   churn    - a few keys set, deleted and set again many times
#   distinct - set on q - 1 different keys of 8 letters with values near 10^9, then size
#   bigval   - values near 10^9 and many inc on the same keys
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
AZ = "abcdefghijklmnopqrstuvwxyz"


def key(lo=1, hi=8):
    return "".join(rng.choice(AZ) for _ in range(rng.randint(lo, hi)))


def pool(k, lo=1, hi=8):
    s = set()
    while len(s) < k:
        s.add(key(lo, hi))
    return sorted(s)


ops = []
body = q - 1
if mode == "distinct":
    for k in pool(body, 8, 8):
        ops.append(f"set {k} {rng.randint(10**9 - 1000, 10**9)}")
    rng.shuffle(ops)
else:
    if mode == "small":
        keys, w = ["a", "b", "ab", "ba"], [3, 2, 2, 2, 1]
    elif mode == "missing":
        keys, w = pool(max(2, q // 4)), [2, 4, 4, 1, 3]
    elif mode == "incnew":
        keys, w = pool(max(2, q // 2)), [1, 2, 1, 6, 1]
    elif mode == "churn":
        keys, w = pool(rng.randint(2, 5)), [4, 2, 4, 1, 1]
    elif mode == "bigval":
        keys, w = pool(rng.randint(3, 20)), [1, 2, 1, 6, 1]
    else:
        keys, w = pool(max(2, q // 8)), [3, 3, 2, 2, 1]
    for _ in range(body):
        op = rng.choices(["set", "get", "del", "inc", "size"], weights=w)[0]
        k = rng.choice(keys)
        if op == "set":
            v = rng.randint(10**9 - 100, 10**9) if mode in ("bigval", "missing") else rng.randint(1, 10**9 if rng.random() < 0.5 else 50)
            ops.append(f"set {k} {v}")
        elif op == "size":
            ops.append("size")
        else:
            ops.append(f"{op} {k}")
ops.append("size")
print("\n".join([str(q)] + ops))
