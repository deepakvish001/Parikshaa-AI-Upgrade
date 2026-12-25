# Args: seed q hi [mode]. Prints one test: q operations on the trolley, thicknesses in 1..hi.
# A removal is only written when the trolley is not empty, and there is at least one question.
# Modes: random (default);
#   seesaw (half the operations put books on the right, then removals alternate left, right,
#           left, right..., with a question now and then: moving a whole stack at every switch
#           costs about q^2 / 8);
#   tall (half the operations put books on, then only questions: scanning for the thickest
#         book costs about q^2 / 4);
#   falling (books put on the right, thickest first, then taken from the left with questions:
#            the thickest book changes after every removal);
#   tiny (thicknesses 1..3, many ties);
#   drain (again and again: a few books go on one end, then all of them come off the other end,
#         with questions in between and on the empty trolley: stale maxima show).
import random
import sys

args = sys.stdin.readline().split()
seed, q, hi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "tiny":
    hi = min(hi, 3)

ops = []
size = 0


def put(side, x):
    global size
    ops.append(f"{side} {x}")
    size += 1


def take(side):
    global size
    ops.append(str(side))
    size -= 1


if mode == "seesaw":
    half = q // 2
    for _ in range(half):
        put(2, rng.randint(1, hi))
    turn = 3
    while len(ops) < q:
        if size > 0 and rng.random() < 0.9:
            take(turn)
            turn = 7 - turn
        else:
            ops.append("5")
elif mode == "tall":
    for _ in range(q // 2):
        put(rng.choice((1, 2)), rng.randint(1, hi))
    while len(ops) < q:
        ops.append("5")
elif mode == "drain":
    while len(ops) < q:
        side = rng.choice((1, 2))
        for _ in range(rng.randint(1, 40)):
            if len(ops) < q:
                put(side, rng.randint(1, hi))
        while size > 0 and len(ops) < q:
            take(3 if side == 2 else 4)
            if len(ops) < q and rng.random() < 0.6:
                ops.append("5")
        if len(ops) < q:
            ops.append("5")
elif mode == "falling":
    vals = sorted((rng.randint(1, hi) for _ in range(q // 3)), reverse=True)
    for x in vals:
        put(2, x)
    while len(ops) < q:
        if size > 0 and len(ops) % 2 == 0:
            take(3)
        else:
            ops.append("5")
else:
    while len(ops) < q:
        r = rng.random()
        if r < 0.45 or size == 0 and r < 0.8:
            put(rng.choice((1, 2)), rng.randint(1, hi))
        elif r < 0.75 and size > 0:
            take(rng.choice((3, 4)))
        else:
            ops.append("5")
if "5" not in ops:
    ops[-1] = "5"  # every test asks at least one question
print(q)
print("\n".join(ops))
