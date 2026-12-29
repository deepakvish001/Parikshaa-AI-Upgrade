import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["tea", "bus", "mango", "hostel", "exam", "x"]
if kind == "few":
    words = ["tea", "bus", "x"]
top = 300 if kind == "large" else 40
engines = ["house", "index", "server"] if kind == "own" else ["index", "server", "server", "index", "house"]
rows = []
made = 0


def page():
    global made
    made += 1
    k = rng.randint(1, min(4, len(words)))
    rows.append(f"page {rng.choice('abcdefgh')}{made} {k} " + " ".join(rng.choice(words) for _ in range(k)))


for _ in range(min(q // 4, 100 if kind == "large" else 8)):
    page()
rows.append(f"box {rng.choice(engines)} {rng.randint(1, 9)}")
last = "tea"
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.15 and made < top:
        page()
    elif x < 0.23:
        rows.append(f"box {rng.choice(engines)} {rng.randint(1, 20 if kind == 'large' else 7)}")
    elif x < 0.33:
        rows.append(f"switch {rng.choice(engines)}")
        if len(rows) < q - 1:
            rows.append(f"type {last}")
    elif x < 0.78:
        last = last if rng.random() < 0.45 else rng.choice(words)
        rows.append(f"type {last}")
    else:
        rows.append("calls")
rows.append("calls")
print(q)
print("\n".join(rows))
