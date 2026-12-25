# Args: seed q mode. Prints one test with q commands (T c, D k, U, R, Q p).
# Modes:
#   random  typing, deletes, undos, redos and questions mixed (default)
#   swing   type about a third of q letters, delete them all with one D, then U, R, U, R, ... on that D
#           again and again: a solution that really removes and re-adds the letters does O(n) per U/R
#   cover   short deletes followed by typing, then undos: typing covers letters that an undo of the
#           delete must bring back (catches a buffer that does not save the covered letter)
#   redo    undos, then a new edit, then redos (the new edit must clear the redo stack)
#   clamp   deletes larger than the text, deletes on an empty text, undos and redos of them
#   emptyredo  type a few letters, undo some (often all), D on the text that may be empty, then R:
#           a D that deletes nothing is not an edit and must keep the redo list
#   tallq   type half of q letters, then many Q between U R pairs: building the whole text per question is too slow
# The generator replays everything on a list model, so its questions ask about real positions:
# mostly inside the text, sometimes the last letter, sometimes past the end.
import random
import sys

args = sys.stdin.readline().split()
seed, q, mode = int(args[0]), int(args[1]), args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
ALPHA = "abcdefghijklmnopqrstuvwxyz"

text, undo_s, redo_s, cmds = [], [], [], []


def T(c):
    text.append(c)
    undo_s.append(("T", c))
    redo_s.clear()
    cmds.append("T " + c)


def D(k):
    d = min(k, len(text))
    if d:
        gone = text[len(text) - d:]
        del text[len(text) - d:]
        undo_s.append(("D", gone))
        redo_s.clear()
    cmds.append(f"D {k}")


def U():
    if undo_s:
        e = undo_s.pop()
        if e[0] == "T":
            text.pop()
        else:
            text.extend(e[1])
        redo_s.append(e)
    cmds.append("U")


def R():
    if redo_s:
        e = redo_s.pop()
        if e[0] == "T":
            text.append(e[1])
        else:
            del text[len(text) - len(e[1]):]
        undo_s.append(e)
    cmds.append("R")


def Q():
    n = len(text)
    r = rng.random()
    if n == 0 or r < 0.1:
        p = n + rng.randint(1, 3)
    elif r < 0.25:
        p = n
    else:
        p = rng.randint(max(1, n - 20), n) if rng.random() < 0.5 else rng.randint(1, n)
    cmds.append(f"Q {p}")


def letter():
    return rng.choice(ALPHA[:rng.choice([3, 26])])


if mode == "swing":
    n = q // 3
    for _ in range(n):
        T(letter())
    D(n)
    # From here on the text only swings between all n letters (after U) and empty (after R).
    # The commands are written directly, without replaying them on the model (that would be slow).
    full = True
    U()
    while len(cmds) < q - 1:
        if rng.random() < 0.05:
            cmds.append(f"Q {rng.randint(1, n + 2) if full else rng.randint(1, 3)}")
        cmds.append("R" if full else "U")
        full = not full
elif mode == "emptyredo":
    while len(cmds) < q - 1:
        for _ in range(rng.randint(1, 4)):
            T(letter())
        while undo_s and (text or rng.random() < 0.5):
            U()
        D(rng.randint(1, 9))
        while redo_s:
            R()
            Q()
        D(10**9)
elif mode == "tallq":
    for _ in range(q // 2):
        T(letter())
    while len(cmds) < q - 1:
        if rng.random() < 0.25:
            cmds.append(f"Q {rng.randint(1, len(text) - 1)}")
        else:
            cmds += ["U", "R"]
else:
    while len(cmds) < q - 1:
        r = rng.random()
        if mode == "cover":
            if r < 0.3:
                T(letter())
            elif r < 0.45:
                D(rng.randint(1, 4))
            elif r < 0.75:
                U()
            elif r < 0.85:
                R()
            else:
                Q()
        elif mode == "redo":
            if r < 0.25:
                T(letter())
            elif r < 0.33:
                D(rng.randint(1, 5))
            elif r < 0.55:
                U()
            elif r < 0.8:
                R()
            else:
                Q()
        elif mode == "clamp":
            if r < 0.3:
                T(letter())
            elif r < 0.5:
                D(rng.choice([rng.randint(1, 10), 10**9, len(text) + 1, len(text) + 5]))
            elif r < 0.65:
                U()
            elif r < 0.8:
                R()
            else:
                Q()
        else:
            if r < 0.4:
                T(letter())
            elif r < 0.5:
                D(rng.choice([1, 2, rng.randint(1, 50)]))
            elif r < 0.65:
                U()
            elif r < 0.75:
                R()
            else:
                Q()
Q()
cmds = cmds[:q]
if not any(c.startswith("Q") for c in cmds):
    cmds[-1] = "Q 1"
print(len(cmds))
print("\n".join(cmds))
