import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, c, kind = A[0], A[1], A[2], A[3]
cams = [f"cam{i + 1}" for i in range(c)]
people = ["asha", "ravi", "meena", "kabir", "tara"]
share = {"mix": (4, 5, 2, 1), "crowd": (6, 4, 3, 0), "wrongback": (3, 8, 1, 2), "bad": (2, 3, 6, 2), "calm": (3, 5, 2, 3)}[kind]
print(q)
print(" ".join(cams))
held = []
line = []
ready = list(cams)
def serve():
    while line and ready:
        person, end = line.pop(0)
        camera = ready.pop(0)
        if end:
            ready.append(camera)
        else:
            held.append((person, camera))
for _ in range(q):
    what = rng.choices(["lend", "back", "shoot", "free"], share)[0]
    if what == "lend":
        person = rng.choice(people)
        print("lend", person)
        line.append((person, 0))
    elif what == "back":
        if held and rng.random() < (0.45 if kind == "wrongback" else 0.85):
            person, camera = held.pop(rng.randrange(len(held)))
            ready.append(camera)
        else:
            person, camera = rng.choice(people), rng.choice(cams + ["cam99"])
            if (person, camera) in held:
                held.remove((person, camera))
                ready.append(camera)
        print("back", person, camera)
    elif what == "shoot":
        person = rng.choice(people)
        print("shoot", person, "bad" if rng.random() < (0.6 if kind == "bad" else 0.3) else "good")
        line.append((person, 1))
    else:
        print("free")
    serve()
