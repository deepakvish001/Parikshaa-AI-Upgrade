import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
sections = ["intro", "body", "notes", "end"] + (["list", "map", "table", "index", "thanks", "cover", "aim", "result"] if big else [])
texts = ["old", "new", "red"] if not big else ["old", "new", "red", "blue", "long", "short"]
rows = []
made = 0
def number():
    if rng.random() < 0.08:
        return rng.randint(0, made + 2)
    return rng.randint(max(1, made - (made if big and rng.random() < 0.3 else 5)), max(1, made))
while len(rows) < q - 4:
    x = rng.random()
    if x < 0.3:
        rows.append(f"write {rng.choice(sections)} {rng.choice(texts)}")
    elif x < 0.4:
        rows.append(f"erase {rng.choice(sections)}")
    elif x < 0.6:
        rows.append("commit")
        made += 1 if len(rows) > 1 and rows[-2] != "commit" and rng.random() < 0.8 else 0
    elif x < 0.72:
        rows.append(f"rebuild {number()}")
    elif x < 0.77:
        rows.append(f"goto {number()}")
    elif x < (0.9 if kind == "drop" else 0.84):
        rows.append(f"drop {number()}")
    elif x < 0.93:
        rows.append(f"stored {number()}")
    elif x < 0.95:
        rows.append("reopen")
    else:
        rows.append(rng.choice(["now", "size"]))
rows += ["now", f"rebuild {max(1, made)}", f"rebuild {max(1, made // 2)}", "size"]
print(q)
print("\n".join(rows))
