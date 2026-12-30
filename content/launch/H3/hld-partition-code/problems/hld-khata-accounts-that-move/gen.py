import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, size, points, kind = A[0], A[1], A[2], A[3], A[4]
pool = "neem aam peepal bargad imli jamun ashok sal babul kadam".split()
if kind == "crowd":
    pool += "chir devdar sheesham gulmohar amaltas semal mahua arjun bel nimbu".split()
people = "asha bala chetan deepa esha farid gopal hari indu jaya kiran lata mohan nita om pooja ravi sita tara uma".split()
on, out, change = [], [], {"few": 0.12, "churn": 0.45, "crowd": 0.1}[kind]
for _ in range(rng.randint(1, 3)):
    on.append(rng.choice([p for p in pool if p not in on]))
    out.append("join " + on[-1])
while len(out) < m:
    if rng.random() < change:
        off = [p for p in pool if p not in on]
        if len(on) > 1 and (not off or rng.random() < 0.48):
            out.append("leave " + on.pop(rng.randrange(len(on))))
        elif off:
            on.append(rng.choice(off))
            out.append("join " + on[-1])
    else:
        k = rng.choice(people)
        out.append("put " + (k if rng.random() < 0.2 else k[:4] + str(rng.randint(1, 999))))
print(len(out) + 1)
print(size, points)
print("\n".join(out))
