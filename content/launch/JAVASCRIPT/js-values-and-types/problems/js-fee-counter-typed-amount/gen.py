import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import re
kind = A[2]
q = A[1]
alpha = "0123456789012345 .+-exrs"
def ok(t):
    s = t.strip(" ")
    if len(t) > 8:
        return False
    if re.fullmatch(r"0x[0-9e]+", s):
        return int(s[2:], 16) <= 10 ** 9
    if re.fullmatch(r"[+-]?([0-9]+(\.[0-9]*)?|\.[0-9]+)(e[+-]?[0-9]+)?", s):
        return abs(float(s)) <= 1e9
    return True
def one():
    pad = lambda s: rng.choice(["", " "]) + s + rng.choice(["", "", " "])
    k = kind
    if k == "mix":
        k = rng.choice(["plain", "tail", "sci", "hex", "frac", "junk", "blank", "sign"])
    n = rng.randint(0, 99999 if rng.random() < 0.3 else 50)
    if k == "plain": return pad(str(n))
    if k == "tail": return str(n % 1000) + rng.choice(["rs", " rs", "x", "r", "e", "s", " 5", "-", "+1"])
    if k == "sci": return str(rng.randint(0, 9)) + rng.choice(["", ".5", ".25"]) + "e" + rng.choice(["", "+", "-"]) + str(rng.randint(0, 6))
    if k == "hex": return rng.choice(["0x", "0x", "x"]) + str(rng.randint(0, 99)) + rng.choice(["", "e", "r"])
    if k == "frac": return pad(rng.choice(["%d.%d" % (n % 100, rng.randint(0, 9)), "%d." % (n % 100), ".%d" % rng.randint(0, 9), "%d.00" % (n % 100)]))
    if k == "blank": return rng.choice(["", " "])
    if k == "sign": return rng.choice(["-", "+"]) + rng.choice([str(n % 100), "0", "0.5", "", "-1"])
    return re.sub(" +", " ", "".join(rng.choice(alpha) for _ in range(rng.randint(1, 8))))
print(q)
for _ in range(q):
    t = one()
    while not ok(t):
        t = one()
    print(json.dumps(t))
