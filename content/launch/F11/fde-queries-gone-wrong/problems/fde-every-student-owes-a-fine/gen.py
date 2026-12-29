# Args: seed students fines visitors. Fines of students, of other readers and of visitors (NULL); two thirds are paid.
import random

seed, m, n, v = map(int, input().split())
rng = random.Random(seed)
first = ["Asha", "Bilal", "Chitra", "Dev", "Esha", "Farhan", "Gita", "Hari", "Ishita", "Jatin"]
last = ["Kumari", "Khan", "Nair", "Oraon", "Das", "Munda", "Rao", "Sethi"]
rows = [f"('S-{1000 + i}', '{rng.choice(first)} {rng.choice(last)}')" for i in range(m)]
for i in range(0, m, 500):
    print("INSERT INTO MEM_MST VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
guests = set(rng.sample(range(1, n + 1), v))
rows = []
for i in range(1, n + 1):
    who = "NULL" if i in guests else f"'S-{1000 + rng.randint(0, m + m // 10)}'"
    paid = "NULL" if i in guests or rng.random() < 0.3 else f"'2026-{rng.randint(1, 11):02d}-{rng.randint(1, 28):02d}'"
    rows.append(f"({i}, {who}, '{rng.choice(['late', 'late', 'late', 'torn', 'lost'])}', {rng.randint(1, 60) * 100}, {paid})")
for i in range(0, n, 500):
    print("INSERT INTO FINE_DUE VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
