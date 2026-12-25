# Args: seed q mode [depth]. Prints one test with q commands (cd <path>, cd -, pwd).
# Modes:
#   random  relative and absolute paths with names, '.', '..'; some 'cd -'; some pwd (default)
#   root    many '..' at the root and '.' (".." at the root must stay at the root)
#   dash    many 'cd -' in a row, mixed with short moves (catches a cd - that does not update prev)
#   abs     mostly absolute paths, some relative ones (catches paths always taken as relative)
#   deep    first one cd that goes depth folders down, then many short moves ('cd x', 'cd ..', 'cd -'):
#           a solution that copies the whole path on every cd does about depth * q steps
#   stay    a move, then cds that do not change the folder ("cd .", "cd x/.."), then "cd -" and pwd
#   multi   long paths of several steps, then "cd -" and pwd (previous folder = before the whole cd); also "cd /" then "cd -"
# The generator replays every command, and drops a pwd if all pwd lines would print over 500000 characters.
import random
import sys

args = sys.stdin.readline().split()
seed, q, mode = int(args[0]), int(args[1]), args[2] if len(args) > 2 else "random"
depth = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
NAMES = ["home", "ravi", "meena", "notes", "src", "a", "b", "x1", "lab", "2026", "bin", "docs"]

plen, parent = [1], [0]
state = {"cur": 0, "prev": 0, "printed": 0}
cmds = []


def apply(path):
    if path == "-":
        state["cur"], state["prev"] = state["prev"], state["cur"]
        return
    node = 0 if path.startswith("/") else state["cur"]
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            node = parent[node]
        else:
            plen.append((0 if node == 0 else plen[node]) + 1 + len(part))
            parent.append(node)
            node = len(parent) - 1
    state["prev"], state["cur"] = state["cur"], node


def cd(path):
    cmds.append("cd " + path)
    apply(path)


def pwd():
    if state["printed"] + plen[state["cur"]] <= 500000:
        state["printed"] += plen[state["cur"]]
        cmds.append("pwd")


def rel_path(k, p_up, p_dot):
    parts = []
    for _ in range(k):
        r = rng.random()
        parts.append(".." if r < p_up else "." if r < p_up + p_dot else rng.choice(NAMES))
    return "/".join(parts)


def any_path():
    k = rng.randint(1, 4)
    if mode == "root":
        p = rel_path(k, 0.5, 0.2)
    else:
        p = rel_path(k, 0.25, 0.1)
    absolute = rng.random() < (0.6 if mode == "abs" else 0.2)
    if absolute:
        return "/" if rng.random() < 0.1 else "/" + p
    return p


if mode == "deep":
    cd("/".join(rng.choice("abcdefghij") for _ in range(depth)))
    while len(cmds) < q - 1:
        r = rng.random()
        if r < 0.35:
            cd(rng.choice("pqrs"))
        elif r < 0.7:
            cd("..")
        elif r < 0.999:
            cd("-")
        else:
            pwd()
    pwd()
elif mode == "stay":
    while len(cmds) < q - 4:
        cd(any_path())
        for _ in range(rng.randint(1, 2)):
            cd(rng.choice([".", "./.", rng.choice(NAMES) + "/.."]))
        cd("-")
        pwd()
    pwd()
elif mode == "multi":
    while len(cmds) < q - 3:
        cd(("/" if rng.random() < 0.2 else "") + rel_path(rng.randint(3, 8), 0.3, 0.05))
        cd("-")
        pwd()
        if rng.random() < 0.7:
            cd("-")
        if rng.random() < 0.2:
            cd("/")
            cd("-")
            pwd()
    pwd()
else:
    p_dash = {"random": 0.1, "root": 0.05, "dash": 0.45, "abs": 0.1}[mode]
    while len(cmds) < q - 1:
        r = rng.random()
        if r < p_dash:
            cd("-")
        elif r < p_dash + 0.25:
            pwd()
        else:
            cd(any_path())
    pwd()
    if len(cmds) < q:
        pwd()
cmds = cmds[:q]
if "pwd" not in cmds:
    cmds[-1] = "pwd"
print(len(cmds))
print("\n".join(cmds))
