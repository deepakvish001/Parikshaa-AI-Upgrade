# Args: seed n vmax [mode]. Prints one test: n students with maths and science marks in 1..vmax.
# Modes: random (default), ties (only a few distinct marks in each subject, so equal maths and
#        equal science are everywhere), chain (both marks strictly increasing together: every
#        pair counts, the biggest answer), anti (maths up, science down: the answer is 0),
#        samemaths (one maths mark for almost everyone),
#        samescience (one science mark for almost everyone: equal science must not count),
#        stairs (a few maths marks; inside one maths mark science rises a lot, and the groups also
#        rise: a wrong order of equal maths marks adds many false pairs).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "ties":
    mv = [rng.randint(1, vmax) for _ in range(4)]
    sv = [rng.randint(1, vmax) for _ in range(4)]
    marks = [(rng.choice(mv), rng.choice(sv)) for _ in range(n)]
elif mode == "chain":
    ms = sorted(rng.sample(range(1, vmax + 1), n))
    ss = sorted(rng.sample(range(1, vmax + 1), n))
    marks = list(zip(ms, ss))
elif mode == "anti":
    ms = sorted(rng.sample(range(1, vmax + 1), n))
    ss = sorted(rng.sample(range(1, vmax + 1), n), reverse=True)
    marks = list(zip(ms, ss))
elif mode == "samemaths":
    m0 = rng.randint(1, vmax)
    marks = [(m0 if rng.random() < 0.9 else rng.randint(1, vmax), rng.randint(1, vmax)) for _ in range(n)]
elif mode == "samescience":
    s0 = rng.randint(1, vmax)
    marks = [(rng.randint(1, vmax), s0 if rng.random() < 0.9 else rng.randint(1, vmax)) for _ in range(n)]
elif mode == "stairs":
    g = rng.randint(2, 6)
    w = vmax // g
    marks = []
    for i in range(n):
        j = i % g
        marks.append((j + 1, rng.randint(j * w + 1, (j + 1) * w)))
else:
    marks = [(rng.randint(1, vmax), rng.randint(1, vmax)) for _ in range(n)]
rng.shuffle(marks)
print(n)
print("\n".join(f"{a} {b}" for a, b in marks))
