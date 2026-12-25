import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
people, inside, rw, ww = [], set(), set(), []


def settle():
    if not any(people[x - 1] == "W" for x in inside):
        if ww:
            if not inside:
                inside.add(ww.pop(0))
        else:
            inside.update(rw)
            rw.clear()


out = []


def arrive(t):
    people.append(t)
    p = len(people)
    if t == "R":
        rw.add(p)
    else:
        ww.append(p)
    out.append(t)
    settle()


def act(e, p):
    if e == "L":
        inside.discard(p)
    else:
        ww.remove(p)
    out.append(f"{e} {p}")
    settle()


if kind == "giveup":
    arrive("R")
    arrive("W")
    for _ in range(rng.randint(1, 4)):
        arrive("R")
    act("X", 2)
if kind == "queue":
    arrive(rng.choice("RW"))
    for _ in range(3):
        arrive("W")
    arrive("R")
p_w = {"reads": 10, "writes": 85}.get(kind, 40)
p_x = 30 if kind in ("giveup", "cancel") else 8
while len(out) < q:
    roll = rng.randint(1, 100)
    if ww and roll <= p_x:
        act("X", rng.choice(ww))
    elif inside and roll <= (65 if kind == "drain" else 45):
        act("L", rng.choice(sorted(inside)))
    else:
        arrive("W" if rng.randint(1, 100) <= p_w else "R")
print(len(out[:q]))
print("\n".join(out[:q]))
