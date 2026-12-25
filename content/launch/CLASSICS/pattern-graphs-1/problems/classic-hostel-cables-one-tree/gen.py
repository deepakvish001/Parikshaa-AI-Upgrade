import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
rooms = list(range(1, n + 1))
rng.shuffle(rooms)
if kind == "away":
    rooms.remove(1)
    rooms.append(1)
if kind == "near":
    rooms.remove(1)
    rooms.insert(0, 1)
def tree(group):
    return [(group[rng.randrange(i)], group[i]) for i in range(1, len(group))]
def extra(group):
    a, b = rng.sample(group, 2)
    return (a, b)
if kind == "tree":
    links = tree(rooms)
elif kind == "path":
    links = [(rooms[i - 1], rooms[i]) for i in range(1, n)]
elif kind == "ring":
    links = [(rooms[i - 1], rooms[i]) for i in range(n)]
elif kind == "star":
    links = [(rooms[0], rooms[i]) for i in range(1, n)]
elif kind == "forest":
    links = tree(rooms)
    for _ in range(rng.randint(1, max(1, len(links) // 3))):
        if links:
            links.pop(rng.randrange(len(links)))
elif kind == "loop":
    links = tree(rooms) + [extra(rooms)]
elif kind == "double":
    links = tree(rooms)
    links.append(rng.choice(links)[::-1])
elif kind in ("away", "near"):
    cut = max(2, n - 1 - rng.randrange(max(1, n // 3)))
    main_part = rooms[:cut]
    links = tree(main_part) + [extra(main_part)]
    rest = rooms[cut:]
    links += tree(rest)
elif kind == "dense":
    links = [extra(rooms) for _ in range(min(60000, 2 * n))]
else:
    links = [extra(rooms) for _ in range(rng.randint(0, n))] if n > 1 else []
rng.shuffle(links)
print(n, len(links))
for a, b in links:
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
