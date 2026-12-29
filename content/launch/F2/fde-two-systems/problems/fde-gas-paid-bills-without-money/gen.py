# Args: seed bills. Payments in one or two parts, bounced cheques, part and full refunds, refunds that came back.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
bills, stmt = [], []


def line(kind, bill, back, paise):
    stmt.append((kind, bill, back, paise))
    return len(stmt)


for i in range(n):
    bill, amount = f"B-{5000 + i}", rng.choice([45000, 90300, 90300, 185000])
    state = rng.choice(["PAID", "PAID", "PAID", "OPEN", "CANCELLED"])
    bills.append(f"('{bill}', '{state}', {amount})")
    if state == "OPEN" and rng.random() < 0.8 or rng.random() < 0.04:
        continue
    parts = [amount] if rng.random() < 0.8 else [20000, amount - 20000]
    for part in parts:
        cr = line("CR", bill, None, part)
        if rng.random() < 0.12:
            line("RV", None, cr, part)
            if rng.random() < 0.5:
                line("CR", bill, None, part)
        elif state == "CANCELLED" or rng.random() < 0.06:
            backs = rng.choice([[part], [part], [part - 5000, 5000], [part - 9000]])
            for b in backs:
                rf = line("RF", None, cr, b)
                if rng.random() < 0.25:
                    line("RV", None, rf, b)
                    if rng.random() < 0.5:
                        line("RF", None, cr, b)
    if rng.random() < 0.05:
        line("CR", None, None, 90300)
rows = [f"({k + 1}, '{kind}', " + ("NULL" if b is None else f"'{b}'") + ", " + ("NULL" if t is None else str(t)) + f", {p})" for k, (kind, b, t, p) in enumerate(stmt)]
for table, data in (("gas_bill", bills), ("bank_stmt", rows)):
    for i in range(0, len(data), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(data[i:i + 400]) + ";")
