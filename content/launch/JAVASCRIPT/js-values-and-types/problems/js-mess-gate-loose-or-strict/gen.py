import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
q = A[1]
pool = ["0", "1", "-1", "2", "10", "1.5", "true", "false", "null", "undefined", '""', '" "', '"0"', '"1"', '"1.0"', '" 1 "', '"01"', '"-1"', '"10"', '"1.5"', '".5"', '"1."', '"-"', '"1 0"', '"."', "0.5", '" 10"', '"-0"']
def value():
    if kind == "empty":
        return rng.choice(["null", "undefined", "0", "false", '""', '" "', '"0"'])
    if kind == "numbers":
        n = rng.randint(-20, 20)
        return rng.choice([str(n), '"%d"' % n, '"0%d"' % abs(n), '"%d.0"' % n, '" %d "' % n])
    if kind == "bools":
        return rng.choice(["true", "false", "1", "0", "2", '"1"', '"0"', '"2"', '""'])
    return rng.choice(pool)
rows = [str(q)]
for _ in range(q):
    a = value()
    b = a if rng.random() < 0.15 else value()
    rows += [a, b]
print("\n".join(rows))
