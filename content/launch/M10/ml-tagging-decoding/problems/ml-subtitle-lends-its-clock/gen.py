import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
pool = ["chalo", "mela", "aaj", "raja", "rani", "ghar", "nadi", "chor", "deepak", "sun", "bhai", "kal"]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "same", "apart") else rng.randint(1, n)
    names = pool[:rng.randint(2, 4)] if kind == "tie" else pool
    if kind == "full":
        names = ["".join(rng.choice("abcdeghikmnoprst") for _ in range(4)) for _ in range(300)]
    script = [rng.choice(names) for _ in range(m)]
    heard = []
    for w in script:
        r = rng.random()
        if kind == "same" or r < 0.55:
            heard.append(w)
        elif r < 0.75:
            heard.append(rng.choice(names))
        elif r < 0.85:
            heard += [w, rng.choice(names)]
    if kind == "none" and rng.random() < 0.6:
        heard = []
    if kind == "apart":
        script = ["aa"] * m
        heard = ["bb"] * (m // 2)
    heard = heard[:n]
    now, rows = 0, []
    for w in heard:
        a = now + rng.choice([0, rng.randint(0, 150)])
        now = a + rng.randint(0, 90)
        rows.append("%s %.2f %.2f" % (w, a / 100, now / 100))
    total = now + rng.choice([0, rng.randint(1, 900)])
    out += ["%d %d %.2f" % (m, len(heard), total / 100), " ".join(script)] + rows
print("\n".join(out))
