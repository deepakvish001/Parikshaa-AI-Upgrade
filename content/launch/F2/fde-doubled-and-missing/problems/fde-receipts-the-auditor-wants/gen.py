# Args: seed booths numbers. Prints INSERTs: receipts with reprints, cancelled numbers, lost single numbers and lost runs.
import random
import sys

seed, booths, size = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rcpt, void = [], []
for b in range(1, booths + 1):
    booth, first, lost = f"{rng.choice('NSEW')}{b}", rng.randint(1, 500), 0
    for no in range(first, first + size):
        if lost == 0 and rng.random() < 0.04:
            lost = rng.choice([1, 1, 2, 3, 8])
        if lost:
            lost -= 1
            continue
        if rng.random() < 0.06:
            void.append(f"('{booth}',{no},{rng.choice(['NULL', chr(39) + 'Farida' + chr(39)])})")
            if rng.random() < 0.8:
                continue
        for _ in range(2 if rng.random() < 0.05 else 1):
            rcpt.append((booth, no))
rng.shuffle(rcpt)
rcpt = [f"({i},'{b}',{no},{rng.choice([4000, 6500, 9000])})" for i, (b, no) in enumerate(rcpt, 1)]
for name, rows in (("rcpt", rcpt), ("rcpt_void", void)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
