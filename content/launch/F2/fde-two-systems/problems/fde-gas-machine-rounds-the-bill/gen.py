# Args: seed n. Bills paid on 3 machines (exact, to 10 paise, to a rupee), some typed wrongly, some cancelled.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
memos, slips = [], []
for i in range(n):
    bill = rng.choice([45020, 90350, 102400, 110045, 185000]) + rng.randint(0, 99)
    memos.append(f"('CM-{1000 + i}', {bill})")
    if rng.random() < 0.08:
        continue
    step = rng.choice([1, 10, 100])
    paid = (2 * bill + step) // (2 * step) * step
    roll = rng.random()
    if roll < 0.10:
        paid += rng.choice([-2700, -900, -60, -51, 51, 75, 900, 9000])
    text = "NULL" if roll > 0.95 else f"{paid // 100}.{paid % 100:02d}"
    slips.append(f"'CM-{1000 + i}', {text})")
rng.shuffle(slips)
slips = [f"({k + 1}, {s}" for k, s in enumerate(slips)]
for table, rows in (("cash_memo", memos), ("card_slip", slips)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
