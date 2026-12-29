import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["Close the valve", "Drain the casing", "Open the cover", "Lift out the impeller", "Clean the seat", "Press in the new seal", "Turn the shaft by hand", "Check the gap: 0.3 mm", "Fill the oil to 80 °C mark", "Start the motor"]
NAMES = ["Change the seal", "Change the bearing", "Clean the strainer", "Set the pressure switch", "Winter storage"]
print(t)
for _ in range(t):
    size = rng.randint(1, 6 if n < 30 else 20)
    overlap = rng.randint(0, size - 1)
    if kind == "full":
        overlap = size - 1
    if kind == "none":
        overlap = 0
    jobs = []
    for j in range(rng.randint(0, 5) if n < 30 else rng.randint(4, 10)):
        k = rng.randint(0, n)
        if kind == "exact":
            k = min(n, size + rng.randint(0, 4) * (size - overlap) + rng.choice([0, 0, 0, 1, -1]))
        if kind == "short":
            k = rng.choice([0, 1, size - 1, size, size + 1])
        jobs.append({"job": rng.choice(NAMES), "steps": [rng.choice(WORDS) for _ in range(max(0, k))]})
    print(json.dumps({"jobs": jobs, "size": size, "overlap": overlap}))
