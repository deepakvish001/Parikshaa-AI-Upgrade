import sys
from math import comb


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, k = data[:2]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
days = comb(n - 1, k - 1) - 1
if not out or out[0] != days:
    no(f"the number of the other days must be {days}")
if len(out) != 1 + days * n:
    no(f"expected {days * n} children in the plan, got {len(out) - 1}")
used = {tuple(sorted(data[2 + i:2 + i + k])) for i in range(0, n, k)}
everybody = list(range(1, n + 1))
for d in range(days):
    day = out[1 + d * n:1 + (d + 1) * n]
    if sorted(day) != everybody:
        no(f"on line {d + 1} of the plan not every child is there exactly once")
    for i in range(0, n, k):
        team = tuple(sorted(day[i:i + k]))
        if team in used:
            no("a team works together twice: " + " ".join(map(str, team)))
        used.add(team)
if len(used) != comb(n, k):
    no("some team is missing")
