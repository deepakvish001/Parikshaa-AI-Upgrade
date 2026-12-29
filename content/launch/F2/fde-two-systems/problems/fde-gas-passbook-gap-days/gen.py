# Args: seed days per_day. Sundays and some holidays have no passbook row; every few days a real mistake.
import datetime
import random
import sys

seed, days, per_day = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start = datetime.date(2026, 4, 1)
book, bank = [(start, "opening balance", 5000000)], []
balance = 5000000
for d in range(days):
    day = start + datetime.timedelta(days=d)
    for _ in range(rng.randint(0, per_day)):
        paise = rng.choice([45000, 90300, 90300, 185000, -30000, -250000])
        roll = rng.random()
        if roll < 0.03:
            book.append((day, "struck out", None))
            continue
        balance += paise
        if roll < 0.05:
            continue
        if roll < 0.07:
            paise += rng.choice([-9000, 2700])
        book.append((day, "refills" if paise > 0 else "expenses", paise))
    if day.weekday() != 6 and rng.random() > 0.06:
        bank.append(f"('{day}', {balance})")
rows = [f"({k + 1}, '{day}', '{what}', " + ("NULL" if p is None else str(p)) + ")" for k, (day, what, p) in enumerate(book)]
for table, data in (("cash_book", rows), ("passbook", bank)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
