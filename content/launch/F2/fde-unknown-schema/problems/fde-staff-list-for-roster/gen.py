# Args: seed staff. Prints staff rows with every kind of flag, test rows and names near them.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
secs = ["DRV", "CND", "WKS", "TRF", "ACC", "STR", "SEC"]
first = ["Mohan", "Salma", "Joseph", "Kavita", "Testina", "Imran", "Lata", "Testo"]
last = ["Rao", "Khan", "Dias", "More", "Gill", "Nair"]
test = ["TEST", "test", "TEST DRIVER 1", "Test user", "test 2", "TEST A B"]
flags = ["NULL", "NULL", "''", "'N'", "'0'", "'Y'", "'y'", "'1'"]
rows = []
for i in range(1, n + 1):
    nm = rng.choice(test) if rng.random() < 0.08 else f"{rng.choice(first)} {rng.choice(last)}"
    if rng.random() < 0.02:
        nm = rng.choice(["Testina", "Latest Tester", "TESTAMMA"])
    rows.append(f"({i}, '{nm}', '{rng.choice(secs)}', {rng.choice(flags)})")
for i in range(0, n, 500):
    print("INSERT INTO STF_MST VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
