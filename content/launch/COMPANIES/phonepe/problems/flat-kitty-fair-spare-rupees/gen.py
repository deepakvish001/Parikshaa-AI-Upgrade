import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
pool = []
seen = set()
while len(pool) < m + 2:
    s = "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 3)))
    if s not in seen:
        seen.add(s)
        pool.append(s)
names = pool[:m]
ghost = pool[m:]
index, bal, carried, bills, out = {}, {}, {}, [], []

def add(n):
    out.append("ADD " + n)
    if n not in index:
        index[n] = len(index)
        bal[n] = 0
        carried[n] = 0

def bill(payer, amount, people):
    out.append("BILL %s %d %d %s" % (payer, amount, len(people), " ".join(people)))
    if payer not in index or any(p not in index for p in people) or len(set(people)) != len(people):
        return
    base, spare = divmod(amount, len(people))
    extra = sorted(people, key=lambda p: (carried[p], index[p]))[:spare]
    bal[payer] += amount
    shares = []
    for p in people:
        shares.append(base + (p in extra))
        bal[p] -= shares[-1]
    for p in extra:
        carried[p] += 1
    bills.append([payer, amount, people, shares, extra, True])

def cancel(i):
    out.append("CANCEL %d" % i)
    if i <= len(bills) and bills[i - 1][5]:
        payer, amount, people, shares, extra, _ = bills[i - 1]
        bills[i - 1][5] = False
        bal[payer] -= amount
        for p, s in zip(people, shares):
            bal[p] += s
        for p in extra:
            carried[p] -= 1

def pay(a, b, x):
    out.append("PAY %s %s %d" % (a, b, x))
    if a in index and b in index and a != b and -bal[a] >= x and bal[b] >= x:
        bal[a] += x
        bal[b] -= x

def some_name():
    if rng.random() < 0.04 or not index:
        return rng.choice(names + ghost)
    return rng.choice(list(index))

def people_list(lo=1, hi=6):
    joined = list(index)
    if not joined:
        return [rng.choice(names)]
    k = rng.randint(min(lo, len(joined)), min(hi, len(joined)))
    p = rng.sample(joined, k)
    if rng.random() < 0.04:
        p.append(rng.choice(p) if rng.random() < 0.5 else rng.choice(ghost))
        p = p[-6:]
    return p

def amount():
    if kind == "big":
        return rng.randint(10**9 - 5, 10**9)
    if kind == "even":
        return 60 * rng.randint(1, 5)
    return rng.randint(1, 25)

def good_pay():
    owe = [n for n in index if bal[n] < 0]
    due = [n for n in index if bal[n] > 0]
    if owe and due:
        a, b = rng.choice(owe), rng.choice(due)
        x = min(-bal[a], bal[b])
        r = rng.random()
        if r < 0.35:
            pay(a, b, x)
        elif r < 0.5:
            pay(a, b, min(10**9, x + 1))
        elif r < 0.65:
            pay(a, b, min(10**9, max(1, -bal[a])))
        elif r < 0.75:
            pay(a, b, min(10**9, max(1, bal[b])))
        else:
            pay(a, b, rng.randint(1, min(10**9, x)))
    else:
        pay(some_name(), some_name(), rng.randint(1, 20))

if kind == "replay":
    for n in names[:6]:
        add(n)
    while len(out) < q:
        if len(out) % 2 == 0:
            bill(rng.choice(names[:6]), rng.randint(1, 10**9), rng.sample(names[:6], 6 if rng.random() < 0.5 else 4))
        else:
            out.append("BALANCE " + rng.choice(names[:6]))
elif kind == "big":
    for n in names:
        add(n)
    while len(out) < q:
        r = rng.random()
        if r < 0.8:
            bill(names[0], amount(), [names[1]] if len(out) % 2 else names[1:3])
        elif r < 0.9:
            out.append("TOP")
        else:
            out.append("BALANCE " + rng.choice(names[:3]))
else:
    for n in names[: max(1, m // 2)]:
        if len(out) < q:
            add(n)
    weights = {"cancel": [4, 30, 30, 8, 14, 14], "pay": [4, 22, 5, 40, 14, 15], "top": [5, 30, 8, 12, 5, 40]}.get(kind, [8, 34, 14, 18, 13, 13])
    while len(out) < q:
        c = rng.choices(["ADD", "BILL", "CANCEL", "PAY", "BALANCE", "TOP"], weights)[0]
        if c == "ADD":
            add(rng.choice(names))
        elif c == "BILL":
            bill(some_name(), amount(), people_list(2 if kind == "cancel" else 1))
        elif c == "CANCEL":
            cancel(rng.randint(1, len(bills) + 1))
        elif c == "PAY":
            good_pay()
        elif c == "BALANCE":
            out.append("BALANCE " + some_name())
        else:
            out.append("TOP")
print(len(out))
print("\n".join(out))
