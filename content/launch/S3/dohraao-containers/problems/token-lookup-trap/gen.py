# Args: seed q mode. Prints one test: q, then q commands (give t x, take t x, ask t, kinds).
# Names have lowercase letters only. Modes:
#   random - 6 short names, all 4 commands
#   wide   - 3000 names of 1 to 8 letters, all 4 commands
#   unseen - many ask / take of names never given, then kinds (catches box[t] on a read)
#   drain  - takes are often bigger than the count, so names keep falling to 0 (catches kept zeros)
#   same   - 1 name only
#   scan   - q / 2 different 4-letter names given, then asks of names that are missing (catches a
#            linear search)
#   kinds  - many kinds commands between gives and takes of 40 names
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"


def word(lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


cmds = []
if mode == "scan":
    names = set()
    while len(names) < q // 2:
        names.add(word(4, 4))
    names = sorted(names, key=lambda _: rng.random())
    for t in names:
        cmds.append(f"give {t} {rng.randint(1, 1000)}")
    given = set(names)
    while len(cmds) < q - 1:
        t = word(4, 4)
        if t not in given:
            cmds.append(f"ask {t}")
    cmds.append("kinds")
else:
    if mode == "random":
        pool = ["a", "bb", "kite", "top", "ball", "zz"]
    elif mode == "same":
        pool = ["mango"]
    elif mode == "kinds":
        pool = [word(2, 6) for _ in range(40)]
    else:
        pool = list({word(1, 8) for _ in range(3000)})
    for i in range(q):
        r = rng.random()
        if mode == "unseen":
            kind = "give" if r < 0.15 else ("take" if r < 0.3 else ("ask" if r < 0.85 else "kinds"))
            t = rng.choice(pool) if kind == "give" or rng.random() < 0.2 else word(1, 8)
        elif mode == "drain":
            kind = "give" if r < 0.35 else ("take" if r < 0.7 else ("ask" if r < 0.85 else "kinds"))
            t = rng.choice(pool[:50])
        elif mode == "kinds":
            kind = "give" if r < 0.3 else ("take" if r < 0.55 else ("ask" if r < 0.6 else "kinds"))
            t = rng.choice(pool)
        else:
            kind = ["give", "take", "ask", "kinds"][int(r * 4)]
            t = rng.choice(pool)
        if kind == "kinds":
            cmds.append("kinds")
        elif kind == "ask":
            cmds.append(f"ask {t}")
        else:
            x = rng.randint(1, 1000) if mode != "drain" or kind == "take" else rng.randint(1, 20)
            cmds.append(f"{kind} {t} {x}")
    if all(c.startswith("give") for c in cmds):
        cmds[-1] = "kinds"
print(q)
print("\n".join(cmds))
