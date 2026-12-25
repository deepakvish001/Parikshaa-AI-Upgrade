import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
kind = A[3]
q = A[1]
def word():
    return " ".join("".join(rng.choice("abcn[]{}01") for _ in range(rng.randint(0, 3))) for _ in range(rng.randint(1, 2))).strip()
def one():
    t = rng.randrange(10)
    if kind == "objects":
        t = rng.choice([0, 6, 7, 8])
    if kind == "falsy":
        return rng.choice(["0", "false", '""', "null", "undefined", "[]", "{}"])
    if kind == "look":
        return rng.choice(['"null"', '"undefined"', '"function"', '"[]"', '"object"', "null", "undefined", "function", '"0"'])
    if t == 0: return "null"
    if t == 1: return "undefined"
    if t == 2: return "function"
    if t == 3: return str(rng.randint(-1000, 1000))
    if t == 4: return rng.choice(["true", "false"])
    if t == 5: return json.dumps(word())
    if t == 6: return json.dumps([rng.randint(0, 9) for _ in range(rng.randint(0, 3))])
    if t == 7: return rng.choice(["{}", '{"a":1}', '{"length":0}', '{"type":"array"}'])
    if t == 8: return rng.choice(["[]", "[null]", "[[]]"])
    return rng.choice(["0", "1.5", "-2.25", '""'])
return_value = str(q) + "\n" + "\n".join(one() for _ in range(q))
print(return_value)
