# Args: seed people receipts. Prints fee receipts from October 2025 to June 2026: phones in several spellings, rejoined people with new numbers, free passes.
import random
import sys

seed, people, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
months = ['2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06']
last = {'2026-02': 28, '2025-11': 30, '2026-04': 30, '2026-06': 30}


def spell(p):
    return rng.choice([p, p, f"+91 {p[:5]} {p[5:]}", f"0{p}", f"{p[:5]}-{p[5:]}", f"91{p}"])


number = {p: p for p in range(people)}
start = {p: rng.randrange(len(months)) for p in range(people)}
rows = []
for i in range(1, n + 1):
    p = rng.randrange(people)
    m = months[rng.randint(start[p], min(start[p] + 5, len(months) - 1))]
    if rng.random() < 0.15:
        number[p] = 5000 + i
    phone = 'NULL' if p % 17 == 5 else "''" if p % 17 == 6 else "'" + spell(str(9820000000 + p * 7919)) + "'"
    paise = rng.choice([0, 99000, 150000, 180000, 180000])
    rows.append(f"({i}, {number[p]}, {phone}, '{m}-{rng.randint(1, last.get(m, 31)):02d}', {paise})")
for i in range(0, len(rows), 250):
    print("INSERT INTO fee_receipts VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
