import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind n m W. kind is path, random or tree, or a shaped kind:
#   nooffer  no sponsor pays anything, so the road number is 0
#   same     every road has one price and one offer, so many offers tie
#   apart    one village has no road at all, so the answer is -1 0
#   swap     a cheap chain and dear side roads with huge offers: the winner is not in the tree
#   long     a chain of dear roads, so the total passes 32 bits and the chain is very deep
def shaped(kind, n, m, W):
    last = n - 1 if kind == "apart" else n
    if kind in ("swap", "long"):
        roads = [(v - 1, v) for v in range(2, n + 1)]
    else:
        roads = [(rng.randint(1, v - 1), v) for v in range(2, last + 1)]
    chain = len(roads)
    while len(roads) < m:
        roads.append(tuple(sorted(rng.sample(range(1, last + 1), 2))))
    rows = []
    for k, (u, v) in enumerate(roads):
        if kind == "nooffer":
            w, s = rng.randint(0, W), 0
        elif kind == "same":
            w, s = W, W // 2
        elif kind == "swap":
            w = rng.randint(1, 1000) if k < chain else rng.randint(W // 2, W)
            s = 0 if k < chain else w - rng.randint(0, 2000)
        elif kind == "long":
            w = rng.randint(W // 2, W - 1) if k < chain else W
            s = rng.randint(0, 100) if k < chain else rng.randint(W // 2, W)
        else:
            w = rng.randint(0, W)
            s = rng.randint(0, w)
        rows.append((u, v, w, s))
    rng.shuffle(rows)
    print(n, len(rows))
    for row in rows:
        print(*row)


kind, n, m, W = A[1], A[2], A[3], A[4]
if kind in ("nooffer", "same", "apart", "swap", "long"):
    shaped(kind, n, m, W)
    sys.exit()
if kind == "path":
    roads = [(v - 1, v) for v in range(2, n + 1)]
elif kind == "random":
    roads = []
else:
    roads = [(rng.randint(1, v - 1), v) for v in range(2, n + 1)]
while len(roads) < m:
    roads.append((rng.randint(1, n), rng.randint(1, n)))
rng.shuffle(roads)
print(n, len(roads))
for u, v in roads:
    w = rng.randint(0, W)
    s = rng.randint(0, w) if rng.random() < 0.7 else rng.randint(0, w // 10)
    print(u, v, w, s)
