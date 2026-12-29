# Args: seed members loans. Loans with due days crowded around 30 days before the run day; a third given back.
import datetime
import random

seed, m, n = map(int, input().split())
rng = random.Random(seed)
run = datetime.date(2026, 11, 30)
print(f"INSERT INTO RUN_DAY VALUES ('{run}');")
rows = []
for i in range(1, n + 1):
    back = rng.choice([rng.randint(28, 33), rng.randint(-14, 200), rng.randint(-14, 29), rng.randint(31, 90)])
    due = run - datetime.timedelta(days=back)
    ret = "NULL"
    if rng.random() < 0.3:
        ret = "'" + str(min(run, due + datetime.timedelta(days=rng.randint(-10, 40)))) + "'"
    rows.append(f"({i}, 'M-{rng.randint(1, m)}', '{rng.randint(1, 9999):04d}', '{due}', {ret})")
for i in range(0, n, 500):
    print("INSERT INTO LOAN_BK VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
