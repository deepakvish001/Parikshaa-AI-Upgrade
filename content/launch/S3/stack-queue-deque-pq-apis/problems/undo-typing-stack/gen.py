# Args: seed q mode. Prints one test: q commands (type c, undo, print), with at least 1 print and
# at most 4 * 10^5 printed letters in total.
# Modes:
#   random - about half type, a third undo, the rest print
#   undo   - many undo commands, often on an empty text (pop on empty must not crash)
#   type   - mostly type, few undo, a print now and then (long texts)
#   repeat - letters from only "ab", so a wrong end of the text often looks almost right
#   burst  - runs of type followed by runs of undo that empty the text and go on
#   full   - every command but the last is type, and the last prints the whole long text
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BUDGET = 4 * 10**5
letters = "ab" if mode == "repeat" else "abcdefghijklmnopqrstuvwxyz"
cmds = []
length = 0
printed = 0
run_type = 0
run_undo = 0
for i in range(q):
    if i == q - 1:
        kind = "print"
    elif mode == "full":
        kind = "type"
    elif mode == "undo":
        r = rng.random()
        kind = "type" if r < 0.35 else ("undo" if r < 0.85 else "print")
    elif mode == "type":
        r = rng.random()
        kind = "type" if r < 0.9 else ("undo" if r < 0.97 else "print")
    elif mode == "burst":
        if run_type == 0 and run_undo == 0:
            run_type = rng.randint(1, 12)
            run_undo = run_type + rng.randint(0, 3)
        if run_type > 0:
            run_type -= 1
            kind = "type"
        else:
            run_undo -= 1
            kind = "undo" if rng.random() < 0.85 else "print"
    else:
        r = rng.random()
        kind = "type" if r < 0.5 else ("undo" if r < 0.83 else "print")
    if kind == "print" and printed + length > BUDGET:
        kind = "undo"
    if kind == "type":
        cmds.append("type " + rng.choice(letters))
        length += 1
    elif kind == "undo":
        cmds.append("undo")
        length = max(0, length - 1)
    else:
        cmds.append("print")
        printed += length
print(q)
print("\n".join(cmds))
