import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
names = ["ravi", "asha", "kiran", "meena"]
print(n, q)
for i in range(n):
    if kind == "twins":
        print("ravi", 7)
    else:
        print(rng.choice(names), rng.randint(1, 3))
people = n
def who():
    if kind == "one":
        return 1
    return rng.randint(max(1, people - 5), people) if rng.random() < 0.5 else rng.randint(1, min(people, 6))
pool = {"moves": ["admit", "move", "move", "write", "read"], "drops": ["admit", "drop", "write", "read", "admit"], "copies": ["copy", "admit", "read", "write"]}.get(kind, ["admit", "admit", "write", "write", "read", "read", "pin", "drop", "move", "copy"])
for k in range(q):
    cmd = rng.choice(pool)
    if kind == "one" and k % 10:
        cmd = rng.choice(["write", "read"])
    if cmd == "copy" and people >= 5000:
        cmd = "read"
    if cmd == "copy":
        print("copy", who())
        people += 1
        continue
    pin = rng.choice([0, 0, 0, 0, 9999])
    if kind == "one":
        pin = 0
    text = "%s %d %d %d" % (cmd, rng.randint(0, 1), who(), pin)
    if cmd == "write":
        text += " " + rng.choice(["fever", "cough", "fine", "rest"])
    if cmd == "pin":
        text += " " + str(rng.choice([0, 0, 9999]))
    print(text)
