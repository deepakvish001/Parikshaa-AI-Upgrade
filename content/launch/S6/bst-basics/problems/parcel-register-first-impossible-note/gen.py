# Anti modes: old = the last number repeats the first one (breaks only an old limit); bound = the last number
# equals the current limit on the far side; first = the target comes first.
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, mode = A[1], A[2]
t = rng.randint(m + 2, 10**6 - m - 2)
below = sorted(rng.sample(range(1, t), m))
above = sorted(rng.sample(range(t + 1, 10**6 + 1), m), reverse=True)
note = []
i = j = 0
for _ in range(m):
    if rng.random() < 0.5:
        note.append(below[i])
        i += 1
    else:
        note.append(above[j])
        j += 1
if mode == "spoil" and m > 1:
    k = rng.randint(1, m - 1)
    note[k] = note[rng.randint(0, k - 1)] if rng.random() < 0.3 else rng.randint(1, 10**6)
elif mode == "after" and m > 1:
    note[rng.randint(0, m - 2)] = t
elif mode == "end":
    note[-1] = t
elif mode == "old":
    note[-1] = note[0]
elif mode == "bound":
    side = note[-2] < t
    note[-1] = [x for x in note[:-1] if (x < t) != side][-1]
elif mode == "first":
    note[0] = t
print(m, t)
print(*note)
