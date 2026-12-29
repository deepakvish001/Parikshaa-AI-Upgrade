import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "ravi", "meena", "john", "farah", "gopal"]
books = ["maths", "hindi", "atlas"]
libs = ["main"] if kind == "one" else ["main", "east"]
rows = ["open main 3 2 lump 20", "copies main maths 1"]
if len(libs) > 1:
    rows += ["open east 4 1 daily 2 7", "copies east maths 1", "copies east hindi 1"]
day = 1
has = []
while len(rows) < q:
    x = rng.random()
    lib, who, book = rng.choice(libs), rng.choice(people), rng.choice(books[:2] if rng.random() < 0.85 else books)
    if rng.random() < 0.3 and day < 1990:
        day += rng.randint(1, 2)
    if x < 0.02:
        rows.append(f"copies {lib} {book} {rng.randint(1, 2)}")
    elif x < 0.26:
        rows.append(f"borrow {lib} {who} {book} {day}")
        has.append((lib, who, book))
    elif x < 0.46:
        if has and rng.random() < 0.9:
            lib, who, book = has.pop(rng.randrange(len(has)))
        rows.append(f"back {lib} {who} {book} {day}")
    elif x < 0.66:
        rows.append(f"hold {lib} {who} {book}")
    elif x < 0.74:
        rows.append(f"drop {lib} {who} {book}")
    elif x < 0.84:
        rows.append(f"pay {lib} {who} {rng.randint(1, 25)}")
    else:
        rows.append(f"{rng.choice(['line', 'kept'])} {lib} {book}")
print(q)
print("\n".join(rows[:q]))
