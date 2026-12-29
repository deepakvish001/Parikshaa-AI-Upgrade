import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["o1", "o2", "o3", "o4", "o5"][: 3 if kind == "few" else 5]
words = ["pay", "cancel", "ship", "deliver", "miss", "return", "submit", "approve", "note"]
good = {"draft": ["submit"], "placed": ["pay"] * 5 + ["cancel"], "paid": ["ship"] * 5 + ["cancel"], "shipped": ["miss"] * 5 + ["deliver"],
        "delivered": ["return"], "cancelled": [], "returned": [], "check": ["approve", "approve", "note"]}
after = {"submit": "placed", "pay": "paid", "cancel": "cancelled", "ship": "shipped", "deliver": "delivered", "return": "returned"}
rows, now, back, miss = [], {}, {}, {}
steps = 0
while len(rows) < q - 1:
    x = rng.random()
    who = rng.choice(pool)
    if who not in now or (now[who] in ("cancelled", "returned") and x < 0.5):
        first = rng.choice(["order", "order", "draft"])
        rows.append(f"{first} {who} {rng.randint(1, 1000000 if kind == 'large' else 900)}")
        now[who], back[who], miss[who], steps = ("draft" if first == "draft" else "placed"), [], 0, 0
    elif x < (0.25 if kind == "check" else 0.08):
        rows.append(f"check {who}")
        back[who].append(now[who])
        now[who] = "check"
    elif x < 0.36:
        # a long history is asked for only now and then, or the output would grow too large
        rows.append(f"{rng.choice(['actions', 'history'])} {who}")
    elif x < 0.46 or not good[now[who]]:
        verb = rng.choice(words)
        if verb in good[now[who]]:
            continue
        rows.append(f"act {who} {verb}")
    else:
        verb = rng.choice(good[now[who]])
        rows.append(f"act {who} {verb}")
        if verb == "approve":
            now[who] = back[who].pop()
        elif verb == "miss":
            miss[who] += 1
            if miss[who] == 3:
                now[who] = "cancelled"
        elif verb in after:
            now[who] = after[verb]
rows.append(f"history {rng.choice(sorted(now))}")
print(q)
print("\n".join(rows))
