import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, lines_, n, kind = A[0], A[1], A[2], A[3]
crash = {"crash": 0.1}.get(kind, 0.02)
wake = {"rival": 0.16, "calm": 0.05}.get(kind, 0.09)
copy = 0.2 if kind == "twice" else 0.05
out = [f"wake {rng.randrange(n)}"]
room = (9 if kind == "rival" else 4) * n  # no new wake while about so many messages are on their way
busy = 3 * n
while len(out) < lines_:
    x = rng.random()
    if x < wake:
        if busy > room:
            continue
        for _ in range(2 if rng.random() < 0.3 else 1):
            if len(out) < lines_:
                out.append(f"wake {rng.randrange(n)}")
                busy += 3 * n
    elif x < wake + crash:
        out.append(f"crash {rng.randrange(n)}")
    else:
        place = 0 if rng.random() < 0.5 else rng.choice([rng.randrange(n), rng.randrange(3 * n), rng.randrange(1000)])
        word = "copy" if rng.random() < copy else ("lose" if rng.random() < 0.12 else "give")
        out.append(f"{word} {place}")
        busy = max(0, busy - (word != "copy"))
print(len(out) + 1)
print(n)
print("\n".join(out))
