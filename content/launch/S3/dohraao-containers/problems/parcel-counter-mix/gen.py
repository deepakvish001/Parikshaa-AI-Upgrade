# Args: seed n q mode. Prints one test: n starting parcels (front to back), then q commands
# (in x, urgent x, ship, return, turn).
# Modes:
#   random - ids 1..10^9, all 5 commands (turn less often)
#   mid    - ids 1..999, all 5 commands
#   empty  - ids 1..99, takes are 4 times as common as adds, so the line is often empty
#   turny  - ids 1..999, every 3rd command or so is a turn
#   ships  - ids 1..9, every command is ship (a long line taken at the front)
#   back   - ids 1..9, 1 turn, then in x and return alternate (both work at the far end of an array)
#   urgent - ids 1..9, every command is urgent x (a long line grown at the front)
#   turns  - ids 1..9, every command is turn except a few ship / return at the end
#   same   - every id is 7, so only the order of takes and EMPTY lines tell answers apart
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
lo, hi = {"random": (1, M), "empty": (1, 99), "ships": (1, 9), "back": (1, 9), "urgent": (1, 9), "turns": (1, 9), "same": (7, 7)}.get(mode, (1, 999))
pid = lambda: rng.randint(lo, hi)
line = [pid() for _ in range(n)]
cmds = []
for i in range(q):
    if mode == "ships":
        cmds.append("ship")
        continue
    if mode == "back":
        cmds.append("turn" if i == 0 else (f"in {pid()}" if i % 2 == 1 else "return"))
        continue
    if mode == "urgent":
        cmds.append(f"urgent {pid()}")
        continue
    if mode == "turns":
        cmds.append("turn" if i < q - 4 else ["ship", "return"][i % 2])
        continue
    r = rng.random()
    if mode == "empty":
        kind = "in" if r < 0.1 else ("urgent" if r < 0.2 else ("ship" if r < 0.55 else ("return" if r < 0.9 else "turn")))
    elif mode == "turny":
        kind = "turn" if r < 0.3 else ["in", "urgent", "ship", "return"][int((r - 0.3) / 0.7 * 4) % 4]
    else:
        kind = "turn" if r < 0.1 else ["in", "urgent", "ship", "return"][int((r - 0.1) / 0.9 * 4) % 4]
    cmds.append(f"{kind} {pid()}" if kind in ("in", "urgent") else kind)
print(n, q)
print(" ".join(map(str, line)))
print("\n".join(cmds))
