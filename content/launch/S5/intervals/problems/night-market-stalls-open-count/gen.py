# Args: seed n q maxt mode. Prints one test: n stalls [l, r) with 0 <= l < r <= maxt and q moments p.
# Modes:
#   random  stalls and moments anywhere
#   short   short stalls (few open at a time)
#   wide    long stalls (many open at a time)
#   edges   most moments are exactly some stall's start or end (the touching rule matters)
#   dup     many stalls share the same start or the same end
#   nested  stalls inside each other, so sorting by start leaves the ends unsorted
#   closed  every stall is in the first half and most moments are late: almost every stall has opened and
#           closed again (walking over the opened stalls for each moment is too slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxt = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def any_stall(maxlen):
    l = rng.randint(0, maxt - 1)
    return l, min(maxt, l + rng.randint(1, max(1, maxlen)))


if mode == "short":
    st = [any_stall(max(1, maxt // 100)) for _ in range(n)]
elif mode == "wide":
    st = [any_stall(maxt) for _ in range(n)]
elif mode == "dup":
    pts = sorted(rng.sample(range(0, maxt + 1), min(maxt + 1, 6)))
    st = []
    for _ in range(n):
        a, b = sorted(rng.sample(pts, 2))
        st.append((a, b))
elif mode == "closed":
    st = []
    for _ in range(n):
        l = rng.randint(0, maxt // 4)
        st.append((l, rng.randint(l + 1, maxt // 2)))
elif mode == "nested":
    st = []
    for _ in range(n):
        d = rng.randint(0, maxt // 2 - 1)
        st.append((d, maxt - d))
else:
    st = [any_stall(maxt // 4 + 1) for _ in range(n)]
if mode in ("edges", "dup", "nested"):
    ends = [x for s in st for x in s]
    ps = [rng.choice(ends) if rng.random() < 0.8 else rng.randint(0, maxt) for _ in range(q)]
elif mode == "closed":
    ps = [rng.randint(maxt // 3, maxt) for _ in range(q)]
else:
    ps = [rng.randint(0, maxt) for _ in range(q)]
print(n, q)
print("\n".join(f"{l} {r}" for l, r in st))
print(" ".join(map(str, ps)))
