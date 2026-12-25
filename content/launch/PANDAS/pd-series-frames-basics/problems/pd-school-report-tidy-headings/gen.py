import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
pool = ["roll", "roll_no", "name", "stu_name", "marks", "score", "house", "remark", "grade", "sec"]
text_names = {"name", "stu_name", "house", "remark", "grade", "sec"}
words = ["Asha", "Ravi", "Red", "Blue", "Good", "Fair", "A", "B"]
print(t)
left = total
for i in range(t):
    n = max(1, left // (t - i))
    left -= n
    while True:
        head = rng.sample(pool, rng.randint(2 if kind == "swap" else 1, 6))
        pairs = {}
        if kind == "swap":
            a, b = rng.sample(head, 2)
            pairs = {a: b, b: a}
        for old in rng.sample(pool, rng.randint(0, 4)):
            if len(pairs) < 6:
                pairs.setdefault(old, rng.choice(pool))
        new = [pairs.get(x, x) for x in head]
        if len(set(new)) != len(new):
            continue
        moved = [pairs[x] for x in head if pairs.get(x, x) != x]
        if kind == "newname" and not moved:
            continue
        drops = rng.sample(pool, rng.randint(0, 3))
        if kind == "newname":
            drops = list(dict.fromkeys([rng.choice(moved)] + drops))[:6]
        if all(x in drops for x in new):
            continue
        break
    print(n, len(pairs), len(drops))
    for old, to in pairs.items():
        print(old, to)
    print(" ".join(drops))
    print(",".join(head))
    for _ in range(n):
        print(",".join(rng.choice(words) if x in text_names else str(rng.randint(0, 1000)) for x in head))
