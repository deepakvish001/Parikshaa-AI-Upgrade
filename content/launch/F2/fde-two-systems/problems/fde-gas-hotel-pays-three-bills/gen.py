# Args: seed transfers. Each transfer has 1 to 6 bills; many are short, some late, some notes mistyped.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
bills, money, notes = [], [], []
numbers = rng.sample(range(10000, 99999), 7 * n)
for t in range(n):
    utr = f"N{70000 + t}"
    start = datetime.date(2026, 4, 1) + datetime.timedelta(days=rng.randint(0, 200))
    total = 0
    for _ in range(rng.randint(1, 6)):
        inv = f"H-{numbers.pop()}"
        amount = 185000 * rng.randint(1, 4)
        total += amount
        day = start + datetime.timedelta(days=rng.randint(0, 5))
        bills.append(f"('{inv}', '{day}', {amount})")
        notes.append(f"('{inv}', '{utr}')")
    if rng.random() < 0.1:
        notes.append(f"('H-X{t}', '{utr}')")
    if rng.random() < 0.9:
        paid = rng.choice([total, total, total - 50000, total // 2, total // 3, total + 90000])
        money.append(f"('{utr}', '{start + datetime.timedelta(days=15)}', {paid})")
bills += [f"('H-{numbers.pop()}', '2026-11-01', 185000)" for _ in range(n // 5)]
for rows in (bills, notes):
    rng.shuffle(rows)
for table, rows in (("inv", bills), ("bank_in", money), ("pay_note", notes)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
