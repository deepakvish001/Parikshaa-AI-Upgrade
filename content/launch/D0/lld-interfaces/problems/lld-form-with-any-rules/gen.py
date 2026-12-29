import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
fields = ["city", "phone", "house", "roll"]
texts = ["pune", "agra", "12", "9", "2024", "red", "blue", "a1", "delhi"]
rows = []
def word():
    return rng.choice(texts)
while len(rows) < q - 1:
    x = rng.random()
    f = rng.choice(fields)
    if x < (0.02 if kind == "large" else 0.05):
        rows.append("new")
    elif x < 0.13:
        rows.append(f"min {f} {rng.randint(1, 5)}")
    elif x < 0.19:
        rows.append(f"digits {f}")
    elif x < (0.36 if kind == "list" else 0.27):
        k = rng.randint(1, 5)
        rows.append(f"oneof {f} {k} " + " ".join(word() for _ in range(k)))
    elif x < (0.5 if kind == "list" else 0.33):
        rows.append(f"extra {word()}")
    elif x < 0.54:
        rows.append(f"fresh {f}")
    elif x < 0.76:
        rows.append(f"set {f} {word()}" if rng.random() < 0.7 else f"set {f} {word()}{rng.randint(0, 99)}")
    elif x < 0.79:
        rows.append("clear")
    else:
        rows.append("check")
rows.append("check")
print(len(rows))
print("\n".join(rows))
