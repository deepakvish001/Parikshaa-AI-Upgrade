# Args: seed consumers lines. Consumer numbers written in all the ways the bank's clerks use.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
numbers = rng.sample(range(1, 4 * n), n - n // 5) + rng.sample(range(100000, 130000), n // 5)
people = []
for x in numbers:
    kinds = rng.choice(["D", "D", "D", "C", "DC"])
    people += [(x, k) for k in kinds]
rows = [f"('GA/{x:05d}/{k}', 'Consumer {i + 1}')" for i, (x, k) in enumerate(people)]
lines = []
for i in range(m):
    if rng.random() < 0.08:
        ref = rng.choice([None, "", "CASH DEPOSIT", "REFILL", f"{rng.randint(1, 999)}X", f"{4 * n + rng.randint(1, 999)}D"])
    else:
        x, k = rng.choice(people)
        if rng.random() < 0.05:
            x = x * 10
        number = str(x).zfill(rng.choice([0, 0, 5, 5, 7]))
        sep = rng.choice(["", "", " ", "/", "-", " / "])
        letter = "" if rng.random() < 0.3 else k
        ref = rng.choice(["GA", "GA", "", "ga"]) + sep + number + sep + letter
        if rng.random() < 0.3:
            ref = ref.lower()
        if rng.random() < 0.2:
            ref = " " + ref + " "
    text = "NULL" if ref is None else f"'{ref}'"
    lines.append(f"({i + 1}, {text}, {rng.choice([90300, 185000])})")
for table, data in (("cons_mast", rows), ("autopay_in", lines)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
