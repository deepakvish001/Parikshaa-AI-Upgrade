import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "ghost":
    for i in range(q):
        print("in loyal" if i < q // 2 else "call" if i == q - 1 else "out 99999")
else:
    calls = 0
    joined = 0
    every = max(1, q // 18)
    for i in range(q):
        r = rng.randint(1, 10)
        if calls < 20 and (r <= 3 and q <= 100 or q > 100 and i % every == every - 1) or i == q - 1 and calls == 0:
            print("call")
            calls += 1
        elif r <= 7 or joined == 0:
            c = rng.choice({"naps": ["nap", "nap", "temp"], "relays": ["relay", "relay", "loyal"], "temps": ["temp", "temp", "loyal"]}.get(kind, ["loyal", "nap", "temp", "relay"]))
            if c in ("temp", "relay"):
                print("in", c, rng.choice([1, 1, 2, 3]) if kind != "far" else rng.randint(1, 100))
            else:
                print("in", c)
            joined += 1
        else:
            print("out", rng.randint(1, joined + 3))
