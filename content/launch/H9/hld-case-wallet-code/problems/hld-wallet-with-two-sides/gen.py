import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, rate, people, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = [f"u{i}" for i in range(1, people + 1)]
big = 10**6 if kind == "big" else 300
out, day, k, asked, pays, left, cash = [], 1, 0, [], [], {}, {}
while len(out) < n:
    if rng.random() < (0.03 if kind != "days" else 0.2):
        day += rng.choice([1, 1, 2])
    x = rng.random()
    if x < 0.08:
        out.append("check")
    elif x < 0.16:
        out.append("balance " + rng.choice(names + ["market", "bank"]))
    elif x < 0.28:
        out.append(f"page {rng.choice(names + ['market'])} {rng.randint(max(1, day - 3), day)}")
    elif x < 0.40 and asked:
        w = list(rng.choice(asked[-12:]))
        w[2] = str(day)
        if rng.random() < 0.3:
            w[-1] = str(int(w[-1]) % big + 1)
        out.append(" ".join(w))
    else:
        k += 1
        if x < 0.72 and pays:
            key = rng.choice(pays[-6:])
            if rng.random() < 0.05:
                key = f"k{rng.randint(1, k)}"
            rest = left.get(key, 5)
            part = rest if rng.random() < 0.2 else rng.randint(1, max(1, rest // rng.choice([1, 2, 5, 12]) + (rng.random() < 0.15)))
            left[key] = max(1, rest - part)
            w = ["refund", f"k{k}", str(day), key, str(part)]
        else:
            giver, taker = rng.sample(names, 2)
            amount = rng.randint(1, big)
            if x > 0.9 or not pays:
                giver, amount = "bank", rng.randint(big // 2 + 1, big)
                cash[taker] = cash.get(taker, 0) + amount
            elif rng.random() < 0.7 and cash:
                giver = rng.choice(sorted(cash))
                taker = rng.choice([u for u in names if u != giver])
                amount = rng.randint(1, max(1, min(big, cash[giver] // 2)))
                cash[giver] = max(1, cash[giver] - amount)
                cash[taker] = cash.get(taker, 0) + amount
            w = ["pay", f"k{k}", str(day), giver, taker, str(amount)]
            pays.append(w[1])
            left[w[1]] = amount
        asked.append(w)
        out.append(" ".join(w))
print(len(out) + 1)
print(limit, rate)
print("\n".join(out))
