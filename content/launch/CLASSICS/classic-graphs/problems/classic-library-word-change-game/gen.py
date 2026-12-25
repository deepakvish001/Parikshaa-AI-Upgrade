import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, length, kind = A[1], A[2], A[3]
size = {"ab": 2, "abc": 3, "few": 4}.get(kind, 26)
letters = "abcdefghijklmnopqrstuvwxyz"[:size]

def word():
    return "".join(rng.choice(letters) for _ in range(length))

words = []
have = set()

def add(w):
    if w not in have:
        have.add(w)
        words.append(w)
        return True
    return False

if kind == "snake":
    masks = {}
    cur = word()
    fails = 0
    add(cur)
    for i in range(length):
        masks.setdefault(cur[:i] + "*" + cur[i + 1:], set()).add(cur)
    while len(words) < n and fails < 2000:
        i = rng.randrange(length)
        other = cur[:i] + rng.choice(letters) + cur[i + 1:]
        near = set()
        for j in range(length):
            near |= masks.get(other[:j] + "*" + other[j + 1:], set())
        if other in have or near != {cur}:
            fails += 1
            continue
        fails = 0
        add(other)
        for j in range(length):
            masks.setdefault(other[:j] + "*" + other[j + 1:], set()).add(other)
        cur = other
    start, goal = words[0], words[-1]
else:
    want = min(n, size ** length - 1)
    start = word()
    while len(words) < want:
        if words and rng.random() < 0.6:
            base = rng.choice(words[-20:])
            i = rng.randrange(length)
            add(base[:i] + rng.choice(letters) + base[i + 1:])
        else:
            add(word())
    goal = rng.choice(words)
    while goal == start:
        goal = rng.choice(words)
    if kind == "missing":
        goal = word()
        while goal == start or goal in have:
            goal = word()
if start == goal:
    start = start[:-1] + ("a" if start[-1] != "a" else "b")
if kind != "snake":
    rng.shuffle(words)
elif len(words) > 1:
    words = words[1:]
    rng.shuffle(words)
print(start, goal)
print(len(words))
print(*words)
