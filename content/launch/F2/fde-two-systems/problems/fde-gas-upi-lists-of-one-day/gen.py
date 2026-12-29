# Args: seed n. n payments; most are in both lists, some on one side, some with another or an empty amount.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
PRICES = [45000, 90300, 90300, 90300, 110000, 185000]
left, right = [], []
for i, ref in enumerate(rng.sample(range(633410000000, 633419999999), n)):
    amount = rng.choice(PRICES)
    roll = rng.random()
    if roll > 0.10:
        typed = amount
        if roll < 0.16:
            typed = amount + rng.choice([-9000, -100, 100, 2700])
        elif roll < 0.22:
            typed = "NULL"
        left.append(f"('{ref}', 'M-{3000 + i}', {typed})")
    if not 0.10 < roll <= 0.13 and not 0.90 < roll:
        right.append(f"('{ref}', 'PAYER {rng.randint(1, n)}', {amount})")
rng.shuffle(right)
for table, rows in (("upi_rcpt", left), ("bank_upi", right)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
