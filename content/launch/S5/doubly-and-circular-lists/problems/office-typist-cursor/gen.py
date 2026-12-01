# Args: seed n mode. Prints one test: n editor commands (I c, B, L, R).
# Modes:
#   random - a mix of all four commands
#   type   - almost only inserts at the end (a long final text)
#   front  - insert, then L: every letter goes in at the very start (slow for array inserts)
#   edges  - many L and B while the cursor is at the start, many R at the end
#   erase  - type a word, then backspace everything (often EMPTY), and repeat
#   middle - type a long text, walk to its middle, then insert and delete there
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = "abcdefghijklmnopqrstuvwxyz"
cmds = []
length = 0
cursor = 0


def emit(c):
    global length, cursor
    if c == "I":
        cmds.append("I " + rng.choice(L))
        length += 1
        cursor += 1
    elif c == "B":
        cmds.append("B")
        if cursor > 0:
            cursor -= 1
            length -= 1
    elif c == "L":
        cmds.append("L")
        cursor = max(0, cursor - 1)
    else:
        cmds.append("R")
        cursor = min(length, cursor + 1)


while len(cmds) < n:
    if mode == "type":
        emit("I" if rng.random() < 0.97 else rng.choice("BLR"))
    elif mode == "front":
        emit("I")
        if len(cmds) < n:
            emit("L" if rng.random() < 0.95 else "B")
    elif mode == "edges":
        if cursor == 0:
            emit(rng.choice(["L", "B", "L", "B", "I", "R"]))
        elif cursor == length:
            emit(rng.choice(["R", "R", "B", "L", "I"]))
        else:
            emit(rng.choice(["L", "L", "B", "I", "R"]))
    elif mode == "erase":
        w = rng.randint(1, 6)
        for _ in range(w):
            if len(cmds) < n:
                emit("I")
        if rng.random() < 0.5:
            for _ in range(rng.randint(0, 3)):
                if len(cmds) < n:
                    emit("L")
        for _ in range(w + rng.randint(0, 3)):
            if len(cmds) < n:
                emit("B")
    elif mode == "middle":
        if len(cmds) < n // 3:
            emit("I")
        elif cursor > length // 2 and len(cmds) < n // 2:
            emit("L")
        else:
            emit(rng.choice(["I", "I", "B", "L", "R"]))
    else:
        emit(rng.choice(["I", "I", "I", "B", "L", "R"]))
print(n)
print("\n".join(cmds))
