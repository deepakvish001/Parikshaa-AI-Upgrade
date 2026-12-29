import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
channels, messages = [], []
people = ["ravi", "asha", "omar"]
words = "water lift gate is open shut at six today power back please meeting parking".split()
while len(rows) < q - 1:
    x = rng.random()
    if not channels or x < 0.05:
        c = rng.choice(["c1", "c2", "c3"])
        k = "radio" if kind == "own" else rng.choice(["sms", "mail", "radio"])
        rows.append(f"channel {c} {k}")
        if c not in channels:
            channels.append(c)
    elif not messages or x < (0.12 if q > 100 else 0.2):
        m = rng.choice(["note", "alarm", "news", "list"])
        k = rng.choice(["plain", "urgent", "digest", "digest"])
        rows.append(f"{k} {m} {rng.choice(channels)}" + ("" if k == "plain" else f" {rng.randint(1, 5 if kind == 'large' else 3)}"))
        if m not in messages:
            messages.append(m)
    elif x < 0.8:
        text = " ".join(rng.choice(words) for _ in range(rng.randint(1, 9 if kind == "large" else 4)))[:60].strip()
        rows.append(f"send {rng.choice(messages)} {rng.choice(people)} {text}")
    else:
        rows.append(f"waiting {rng.choice(messages)} {rng.choice(people)}")
if not messages:
    rows = ["channel c1 radio", "digest news c1 1"]
    q = 3
    messages = ["news"]
rows.append(f"waiting {rng.choice(messages)} ravi")
print(q)
print("\n".join(rows))
