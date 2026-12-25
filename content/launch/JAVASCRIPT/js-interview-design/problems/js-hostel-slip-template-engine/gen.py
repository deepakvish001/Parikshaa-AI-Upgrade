import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, t, size, kind = A[1], A[2], A[3], A[4]
paths = ["name", "room.no", "room.wing", "fee.due", "fee.paid", "note", "a", "b.c.d", "x1", "mess.plan"]
paths += ["p" + str(i) + ".q" for i in range(100)]
chosen = paths[:k] if kind != "none" else []
values = ["Ravi", "0", "12", "-7", "", "aB c", "{{name}}", "{{ a }}", "$&", "$1", "}}", "{{", "false", "999999999", "a|upper", "ZED"]
print(len(chosen))
for p in chosen:
    v = rng.choice(values)
    print(p + " " + v if v else p)
good = ["upper", "lower", "pad:0", "pad:3", "pad:8", "or:NA", "or:x9", "or:Nil"]
bad = ["up", "pad:", "pad:100", "or:", "or:a b", "UPPER", "", "left:2"]
odd = ["constructor", "toString", "name.length", "room", "__proto__", "Name", "a.", ".a", "1a", "", "nope", "room.no.x", "fee.toString"]


def tag():
    r = rng.randint(1, 100)
    if kind == "odd" and r <= 50 or r <= 12:
        path = rng.choice(odd)
    else:
        path = rng.choice(paths[:max(k, 1)])
    pieces = [path]
    for _ in range(rng.choice([0, 0, 1, 1, 2, 3])):
        pieces.append(rng.choice(bad) if rng.randint(1, 8) == 1 else rng.choice(good))
    sep = rng.choice(["|", " | "])
    pad = rng.choice(["", " "])
    return "{{" + pad + sep.join(pieces) + pad + "}}"


print(t)
for _ in range(t):
    row = ""
    while True:
        if kind == "braces" and rng.randint(1, 3) == 1:
            part = rng.choice(["{", "}", "{{", "}}", "{{{", "}}}", "|"])
        elif rng.randint(1, 3) == 1:
            part = rng.choice(["Hi", " to ", ":", "-", "$", "x", " "])
        else:
            part = tag()
        if len(row) + len(part) > size:
            break
        row += part
        if rng.randint(1, 6) == 1:
            break
    row = " ".join(row.split())
    print(row or "ok")
