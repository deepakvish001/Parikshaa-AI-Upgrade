# Args: seed loans reminders. Many loans have no reminder, or only failed, unanswered or too early ones.
import datetime
import random

seed, n, m = map(int, input().split())
rng = random.Random(seed)
run = datetime.date(2026, 11, 30)
print(f"INSERT INTO RUN_DAY VALUES ('{run}');")
rows, due_of = [], {}
for i in range(1, n + 1):
    due = run - datetime.timedelta(days=rng.randint(-10, 70))
    due_of[i] = due
    ret = "NULL" if rng.random() < 0.7 else f"'{min(run, due + datetime.timedelta(days=rng.randint(-5, 20)))}'"
    rows.append(f"({i}, 'M-{rng.randint(1, n // 2)}', '{due}', {ret})")
for i in range(0, n, 500):
    print("INSERT INTO LOAN_TB VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
rows = []
for i in range(1, m + 1):
    ln = rng.randint(1, n)
    sent = min(run, due_of[ln] + datetime.timedelta(days=rng.choice([-20, -7, 0, 1, 7, 14, 21])))
    res = rng.choice(["'D'", "'D'", "'F'", "'F'", "NULL"])
    rows.append(f"({i}, {ln}, '{sent}', {res})")
for i in range(0, m, 500):
    print("INSERT INTO RMD_LOG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
