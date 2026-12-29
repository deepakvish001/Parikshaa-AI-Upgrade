import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names, marks, rules = ["total", "items", "age"], ["member", "student", "new", "gift"], ["a", "b", "c", "d", "e"]
top = 100000 if kind == "large" else 6
size, rows = {}, []


def part():
    if rng.random() < 0.4:
        return rng.choice(marks)
    return f"{rng.choice(names)} {rng.choice('<>')} {rng.randint(0, top)}"


while len(rows) < q - 1:
    x = rng.random()
    r = rng.choice(rules)
    if not size or x < 0.12:
        n = rng.randint(1, 12 if kind == "long" else 4)
        rows.append(f"rule {r} " + " and ".join(part() for _ in range(n)))
        size[r] = n
    elif x < 0.18:
        rows.append(f"every {r} {rng.randint(1, 3)}")
        size[r] = 1
    elif x < 0.3:
        a, b = rng.choice(list(size)), rng.choice(list(size))
        if size[a] + size[b] <= 50:
            rows.append(f"both {r} {a} {b}")
            size[r] = size[a] + size[b]
    elif x < 0.48:
        rows.append(f"set {rng.choice(names)} {rng.randint(0, top)}")
    elif x < 0.6:
        rows.append(f"mark {rng.choice(marks)}")
    elif x < 0.64:
        rows.append(f"unmark {rng.choice(marks)}")
    elif x < 0.65:
        rows.append("new")
    elif x < 0.92:
        rows.append(f"check {rng.choice(list(size))}")
    else:
        rows.append("asked")
rows.append("asked")
print(q)
print("\n".join(rows))
