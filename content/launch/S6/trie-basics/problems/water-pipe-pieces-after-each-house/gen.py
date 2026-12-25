import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q size letters share [mode]
#   (no mode) - ways of 1..size random letters; share = chance in percent of a "+"
#   dup       - only 12 different ways, so many houses have the same way (catches a set of ways, or a trie with no counts)
#   revive    - connect a batch, disconnect all of it, connect the same ways again (pieces dug out must be counted again)
#   chain     - all ways are beginnings of one long way (removing a long one must keep the shared part)
q, size, al, share = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
if mode:
    base = "".join(rng.choice(al) for _ in range(size))
    pool = ["".join(rng.choice(al) for _ in range(rng.randint(1, size))) for _ in range(12)]
    live, out = [], []
    if mode == "revive":
        while len(out) < q:
            batch = ["".join(rng.choice(al) for _ in range(rng.randint(1, size))) for _ in range(rng.randint(1, 40))]
            for _ in range(2):
                out += ["+ " + w for w in batch]
                rng.shuffle(batch)
                out += ["- " + w for w in batch]
    else:
        while len(out) < q:
            if live and rng.randint(1, 100) > share:
                i = rng.randrange(len(live))
                live[i], live[-1] = live[-1], live[i]
                out.append("- " + live.pop())
            else:
                w = rng.choice(pool) if mode == "dup" else base[:rng.randint(1, size)]
                live.append(w)
                out.append("+ " + w)
    # a cut-off batch is still valid: every "-" comes after its "+"
    print(q)
    print("\n".join(out[:q]))
    sys.exit()
live = []
print(q)
for _ in range(q):
    if live and rng.randint(1, 100) > share:
        i = rng.randrange(len(live))
        live[i], live[-1] = live[-1], live[i]
        print("-", live.pop())
    else:
        w = "".join(rng.choice(al) for _ in range(rng.randint(1, size)))
        live.append(w)
        print("+", w)
