import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
teams = {"m1": ("pune", "delhi"), "m2": ("bhopal", "ranchi"), "m3": ("delhi", "ranchi")}
if kind == "single":
    teams = {"m1": teams["m1"]}
statuses = ["SCHEDULED", "PLAYING", "EXTRA_TIME", "SHOOTOUT", "FINISHED", "ABANDONED"]
rows, m = [], {}
while len(rows) < q - 1:
    k = rng.choice(list(teams))
    home, away = teams[k]
    if k not in m or (m[k][0] in ("FINISHED", "ABANDONED") and rng.random() < 0.35):
        ko = rng.random() < {"league": 0.2, "deep": 1.0}.get(kind, 0.7)
        rows.append(f"{'knockout' if ko else 'league'} {k} {home} {away}")
        m[k] = ["SCHEDULED", ko, [0, 0], [0, 0]]
        continue
    s, ko, goals, shots = m[k]
    x = rng.random()
    if x < 0.15:
        rows.append("show " + k)
        continue
    if x < 0.27:
        rows.append("allowed " + k)
        continue
    count = shots if s == "SHOOTOUT" else goals
    lead = count[0] - count[1]
    if s in ("PLAYING", "EXTRA_TIME", "SHOOTOUT") and x < 0.62:
        # the score stays close, so level and not level both come often
        side = rng.randint(0, 1)
        if abs(lead) >= 1 and rng.random() < 0.7:
            side = 1 if lead > 0 else 0
        name = (home, away)[side]
        if rng.random() < 0.06:
            rows.append(f"goal {k} mysuru")
        elif rng.random() < 0.3:
            rows.append(f"cancel {k} {name}")
            count[side] = max(0, count[side] - 1)
        else:
            rows.append(f"goal {k} {name}")
            count[side] += 1
        continue
    level, open_ = goals[0] == goals[1], []
    if s == "SCHEDULED":
        open_ = ["PLAYING"]
    elif s == "PLAYING":
        open_ = ["EXTRA_TIME" if ko and level else "FINISHED"]
    elif s == "EXTRA_TIME":
        open_ = ["SHOOTOUT" if level else "FINISHED"]
    elif s == "SHOOTOUT" and shots[0] != shots[1]:
        open_ = ["FINISHED"]
    y = rng.random()
    if y < 0.45 or s in ("FINISHED", "ABANDONED"):
        if s in ("PLAYING", "EXTRA_TIME", "SHOOTOUT"):
            want = rng.choice(["FINISHED", "SHOOTOUT", "EXTRA_TIME", "PLAYING"])
        elif rng.random() < 0.3:
            rows.append(f"{rng.choice(['goal', 'cancel'])} {k} {home}")
            continue
        else:
            want = rng.choice(statuses[:5])
    elif y < 0.47:
        want = "ABANDONED"
        open_.append(want)
    elif open_ and (kind != "deep" or open_[0] != "FINISHED" or rng.random() < 0.4):
        want = open_[0]
    else:
        continue
    rows.append(f"move {k} {want}")
    if want in open_:
        m[k][0] = want
rows.append("show " + rng.choice(list(m)))
print(q)
print("\n".join(rows))
