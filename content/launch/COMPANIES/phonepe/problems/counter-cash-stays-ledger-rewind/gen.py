import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
bal = [0] * (n + 1)
sends, state, log, marks, out = [], [], [], [], []
names = ["a", "b", "noon", "eod"][: 2 if q <= 30 else 4]

def move(a, b, x):
    bal[a] -= x
    bal[b] += x

def acct():
    if kind == "scan":
        return rng.choice([1, n, n - 1, n // 2 + 1])
    if n > 8 and rng.random() < 0.7:
        return rng.choice([1, 2, 3, n - 1, n])
    return rng.randint(1, n)

def cash(a, x):
    out.append("CASH %d %d" % (a, x))
    bal[a] += x

def send(a, b, x):
    out.append("SEND %d %d %d" % (a, b, x))
    if a != b and bal[a] >= x:
        move(a, b, x)
        log.append((0, len(sends)))
        sends.append((a, b, x))
        state.append(1)

def reverse(i):
    out.append("REVERSE %d" % (i + 1))
    if i < len(sends) and state[i] == 1:
        a, b, x = sends[i]
        if bal[b] >= x:
            move(b, a, x)
            state[i] = 0
            log.append((1, i))

def mark(name):
    out.append("MARK " + name)
    marks.append((name, len(log)))

def find(name):
    for at in range(len(marks) - 1, -1, -1):
        if marks[at][0] == name:
            return at
    return -1

def back(name):
    out.append("BACK " + name)
    at = find(name)
    if at < 0:
        return
    length = marks[at][1]
    del marks[at + 1 :]
    while len(log) > length:
        k, i = log.pop()
        a, b, x = sends[i]
        if k == 0:
            move(b, a, x)
            state[i] = 0
        else:
            move(a, b, x)
            state[i] = 1

def drop(name):
    out.append("DROP " + name)
    at = find(name)
    if at >= 0:
        del marks[at:]

def amount():
    if kind in ("big", "scan"):
        return rng.randint(10**9 - 3, 10**9)
    if kind == "ties":
        return rng.choice([5, 10])
    return rng.randint(1, 20)

def some_send():
    a = acct()
    rich = [c for c in (acct(), acct(), acct()) if bal[c] > 0]
    if rich and rng.random() < 0.85:
        a = rich[0]
    x = amount()
    if bal[a] > 0 and rng.random() < 0.7:
        x = min(10**9, rng.choice([bal[a], rng.randint(1, min(bal[a], 10**9))]))
    send(a, acct(), x)

if kind == "wide":
    # many accounts hold money, the richest one keeps losing a rupee
    cash(1, 10**9)
    for a in rng.sample(range(3, n + 1), 30000):
        cash(a, rng.randint(1, 9))
    while len(out) < q:
        send(1, 2, 1)
        out.extend(["RICH"] * min(3, q - len(out)))
elif kind == "deep":
    for a in range(1, min(n, 50) + 1):
        cash(a, 10**9)
    mark("start")
    while len(out) < q - 6:
        send(rng.randint(1, min(n, 50)), rng.randint(1, n), rng.randint(1, 100))
    out_tail = ["RICH"]
    out.extend(out_tail)
    back("start")
    out.append("RICH")
    reverse(0)
    back("start")
    out.append("BALANCE 1")
else:
    weights = {"marks": [15, 25, 5, 16, 16, 10, 5, 8], "reverse": [15, 25, 30, 7, 10, 3, 5, 5], "ties": [30, 20, 8, 6, 8, 4, 4, 20], "scan": [30, 10, 3, 3, 3, 1, 0, 50], "big": [45, 25, 6, 5, 5, 2, 6, 6]}.get(kind, [22, 26, 12, 9, 10, 6, 5, 10])
    while len(out) < q:
        c = rng.choices(["CASH", "SEND", "REVERSE", "MARK", "BACK", "DROP", "BALANCE", "RICH"], weights)[0]
        if c == "CASH":
            cash(acct(), amount())
        elif c == "SEND":
            some_send()
        elif c == "REVERSE":
            reverse(max(0, len(sends) - rng.randint(0, 5)) if rng.random() < 0.7 else rng.randint(0, len(sends)))
        elif c == "MARK":
            mark(rng.choice(names))
        elif c == "BACK":
            back(rng.choice(names))
        elif c == "DROP":
            drop(rng.choice(names))
        elif c == "BALANCE":
            out.append("BALANCE %d" % acct())
        else:
            out.append("RICH")
print(n, len(out))
print("\n".join(out))
