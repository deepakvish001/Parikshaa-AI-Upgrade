import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, total, kind = A[1], A[2], A[3], A[4], A[5]
B = 10**9
links = []
label = list(range(1, n + 1))
rng.shuffle(label)
if kind in ("path", "pathup"):
    for i in range(1, n):
        cost = i * 40000 if kind == "pathup" else rng.randint(B - 1000, B)
        links.append((label[i - 1], label[i], cost))
elif kind == "star":
    for i in range(1, n):
        links.append((label[0], label[i], rng.randint(1, B)))
else:
    for i in range(1, n):
        j = rng.randrange(i) if kind != "deep" else rng.randint(max(0, i - 3), i - 1)
        links.append((label[i], label[j], 0))
    top = {"ties": 2, "small": 6, "equal": 1}.get(kind, B)
    links = [(a, b, rng.randint(1, top)) for a, b, _ in links]
top = {"ties": 2, "small": 6, "equal": 1, "path": B, "pathup": B}.get(kind, B)
low = B - 1000 if kind in ("path", "pathup") else 1
while len(links) < m and n > 1:
    a, b = rng.sample(range(1, n + 1), 2)
    links.append((a, b, rng.randint(low, top)))
rng.shuffle(links)
days = []
left = total
for d in range(q):
    room = left - (q - d - 1)
    share = max(1, total // q)
    k = min(n, room, rng.randint(1, 2 * share - 1) if share > 1 else 1)
    if d == q - 1:
        k = min(n, room)
    left -= k
    days.append(rng.sample(range(1, n + 1), k))
print(n, len(links), q)
for a, b, c in links:
    print(a, b, c)
for day in days:
    print(len(day), *day)
