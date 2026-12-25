import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
kinds = ["talk", "fight", "song", "retake", "all"]
n = 0
for i in range(q):
    if kind in ("asks", "asksall") and i >= q // 2:
        print("total", "all" if kind == "asksall" else rng.choice(kinds))
        continue
    if kind == "rich" and i < q - 5:
        print("fight 50 60")
        continue
    if kind == "rich":
        print("total", ["all", "fight", "talk", "all", "fight"][q - 1 - i])
        continue
    c = rng.choice({"odd": ["talk", "retake", "retake", "total"], "retakes": ["song", "retake", "retake", "retake", "total"],
                    "asks": kinds[:4], "asksall": kinds[:4]}.get(kind, ["talk", "fight", "song", "retake", "total"]))
    if c == "talk":
        print(c, rng.randint(1, 20))
    elif c == "fight":
        print(c, rng.choice([1, 50, rng.randint(1, 50)]), rng.choice([1, 60, rng.randint(1, 60)]))
    elif c == "song":
        print(c, rng.randint(1, 60), rng.randint(0, 1))
    elif c == "retake":
        print(c, rng.randint(1, max(1, n + 2)))
    else:
        print(c, rng.choice(kinds))
        continue
    n += 1
