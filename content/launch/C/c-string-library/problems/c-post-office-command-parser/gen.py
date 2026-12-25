import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, kind = A[1], A[2], A[3]
print(q)


def pad(s):
    return " " * rng.choice([0, 0, 0, 1, 2]) + s + " " * rng.choice([0, 0, 0, 1])


def name():
    return rng.choice(["Asha", "Om", "A", "Ram Lal", "Abcdefghijklmno", "Abcdefghijklmnop", "", "R2", "Sita Devi Kumari", "  "])


def pin():
    return rng.choice(["411001", "110001", "999999", "100000", "011001", "41100", "4110011", "41100a", ""])


for t in range(q):
    if kind == "bars":
        s = rng.choice(["POST", "HOLD", "CANCEL", "X"]) + ";" * (size - 6)
    elif kind == "wide":
        s = "POST;" + " " * size + "Om;" + "560001;" + "0" * size + "25"
    elif kind == "good":
        s = rng.choice([
            "POST;%s;%d;%d" % (rng.choice(["Asha", "Om", "Ram Lal"]), rng.randint(100000, 999999), rng.randint(1, 35000)),
            "POST;Meena;411001;35000",
            "HOLD;%d;%d" % (rng.randint(100000, 999999), rng.randint(1, 30)),
            "CANCEL;%d" % rng.randint(100000, 999999)])
    else:
        cmd = rng.choice(["POST", "POST", "POST", "HOLD", "HOLD", "CANCEL", "post", "SEND", "", "POSTS"])
        number = rng.choice(["1", "30", "31", "35000", "35001", "0", "007", "12kg", "-5", "", "5 0", "99999999999"])
        if cmd in ("HOLD",):
            parts = [cmd, pin(), number]
        elif cmd == "CANCEL":
            parts = [cmd, pin()]
        else:
            parts = [cmd, name(), pin(), number]
        r = rng.random()
        if r < 0.1:
            parts.append(rng.choice(["", "x"]))
        elif r < 0.2 and len(parts) > 1:
            parts.pop()
        elif r < 0.25:
            parts.insert(rng.randint(0, len(parts)), "")
        s = ";".join(pad(p) for p in parts)
    print("<" + s + ">")
