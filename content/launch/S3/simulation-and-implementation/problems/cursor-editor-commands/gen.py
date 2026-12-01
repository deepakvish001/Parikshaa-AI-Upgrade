# Args: seed k mode. Prints one test: k, then a string of k keys.
# Keys: a lowercase letter is typed; L, R move the cursor; B is Backspace,
# D is Delete, H is Home, E is End.
# Modes:
#   small  - letters from "abc" and every command key, about half and half
#   random - letters from a..z and every command key, mostly letters
#   front  - k/2 letters, then H, then letters typed at the very start
#   jump   - k/2 letters, then H and E taking turns (a cursor that jumps)
#   erase  - a few letters, then lots of B, D, L and R, often at the ends
#   start  - H and B pressed often, so Backspace at the start happens a lot
import random
import sys

args = sys.stdin.readline().split()
seed, k = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
CMD = "LRBDHE"
if mode == "small":
    keys = [rng.choice("abc") if rng.random() < 0.5 else rng.choice(CMD) for _ in range(k)]
elif mode == "front":
    h = k // 2
    keys = [rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(h)] + ["H"]
    keys += [rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(k - h - 1)]
elif mode == "jump":
    h = k // 2
    keys = [rng.choice("xyz") for _ in range(h)] + ["H" if i % 2 == 0 else "E" for i in range(k - h)]
elif mode == "erase":
    keys = [rng.choice("pq") if rng.random() < 0.3 else rng.choice("BDLRBD") for _ in range(k)]
elif mode == "start":
    keys = [rng.choice("mn") if rng.random() < 0.35 else rng.choice("HBHBLD") for _ in range(k)]
else:
    keys = [rng.choice("abcdefghijklmnopqrstuvwxyz") if rng.random() < 0.6 else rng.choice(CMD) for _ in range(k)]
keys = keys[:k]
while len(keys) < k:
    keys.append("a")
print(k)
print("".join(keys))
