import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n size alphabet head [mode]
# "ties": many ladders of the same top height, listed with the dictionary-first one late.
# "jumps": the tallest ladder climbs by several letters at a time, beside one-letter ladders that are lower.
# "trap": thousands of long lone titles and one ladder of short ones.
# "tails": titles that end like other titles but do not begin with them.
n, size, al, head = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
def rand(k):
    return "".join(rng.choice(al) for _ in range(k))
if mode:
    seen = {}
    if mode == "ties":
        while len(seen) < n - 4:
            w = rand(size - 4)
            for k in range(size - 4, size + 1):
                seen[w + "z" * (k - size + 4)] = True
        rows = sorted(list(seen)[:n], reverse=True)
    elif mode == "jumps":
        for k in (1, 3, 6, 8, 10, 12):
            seen[("z" * 12)[:k]] = True
        while len(seen) < n:
            w = rand(4)
            for k in range(1, 5):
                seen[w[:k]] = True
        rows = list(seen)[:n]
        rng.shuffle(rows)
    elif mode == "trap":
        for k in range(1, 6):
            seen["z" * k] = True
        while len(seen) < n:
            seen[rand(size)] = True
        rows = list(seen)
        rng.shuffle(rows)
    else:
        while len(seen) < n:
            w = rand(rng.randint(1, size))
            for k in range(len(w)):
                if len(seen) < n:
                    seen[w[k:]] = True
        rows = list(seen)
        rng.shuffle(rows)
    print(len(rows))
    print("\n".join(rows))
    sys.exit()
seen = {}
start = al[0] * head
tries = 0
made = []
while len(made) < n and tries < 10 * n:
    tries += 1
    if made and rng.randint(1, 2) == 1:
        w = rng.choice(made) + "".join(rng.choice(al) for _ in range(rng.randint(1, 3)))
    else:
        w = start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))
    if len(w) <= size and w not in seen:
        seen[w] = True
        made.append(w)
rng.shuffle(made)
print(len(made))
print("\n".join(made))
