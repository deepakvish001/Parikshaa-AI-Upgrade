import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, size, q, kind = A
words = ["fees", "rules", "squad", "nets", "kit", "over", "cap", "draft"]
made = [0]
paths = []
spots = []


def build(path, depth):
    made[0] += 1
    paths.append(path or ".")
    is_list = path != "" and rng.random() < 0.25
    count = rng.randint(0, 4)
    if kind == "deep":
        count = 2
    keys = list(range(count)) if is_list else rng.sample(words, count)
    if kind == "drafts" and not is_list and count and "draft" not in keys:
        keys[0] = "draft"
    res = []
    for n, key in enumerate(keys):
        p = str(key) if not path else path + "." + str(key)
        spots.append(p)
        nest = made[0] < size and depth < 12 and (kind == "deep" and n == 0 or rng.random() < 0.55)
        if nest:
            v = build(p, depth + 1)
        else:
            v = rng.choice([None, "ok", rng.randint(0, 99)])
        res.append((key, v))
    spots.append((path + "." if path else "") + ("9" if is_list else "new"))
    return [v for _, v in res] if is_list else dict(res)


book = build("", 0)
tries = 0
while made[0] < size // 2 and tries < 2000:
    tries += 1
    made[0] += 0
    key = "t" + "".join(chr(97 + int(c)) for c in str(tries))
    paths_before = made[0]
    book[key] = build(key, 1)
    spots.append(key)
print(json.dumps(book, separators=(",", ":")))
pre = []
if kind == "prefrozen":
    pre = [p for p in paths if rng.random() < 0.7]
    if "." not in pre:
        pre.insert(0, ".")
elif kind == "mix":
    pre = [p for p in paths if rng.random() < 0.15]
print(len(pre), *pre)
print(q)
deep = sorted(spots, key=lambda s: -s.count(".")) or ["new"]
for _ in range(q):
    p = rng.choice(deep[: max(1, len(deep) // 3)] if kind == "deep" else deep or ["new"])
    if rng.random() < 0.03:
        p = "none.x"
    if rng.random() < 0.7:
        print("set", p, rng.randint(100, 999))
    else:
        print("del", p)
