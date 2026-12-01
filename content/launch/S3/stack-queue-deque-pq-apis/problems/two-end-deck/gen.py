# Args: seed n q mode. Prints one test: n starting cards (top to bottom), then q commands
# (top x, bottom x, draw-top, draw-bottom).
# Modes:
#   random - cards 1..10^9, all 4 commands equally often (use for small tests)
#   mid    - cards 1..999, all 4 commands equally often
#   empty  - cards 1..99, draws are 4 times as common as adds, so the deck is often empty (NONE)
#   top    - cards 1..9, every command is top x (a long deck grown at the top)
#   ends   - cards 1..999, draws alternate between the top and the bottom
#   big    - cards near 10^9, all 4 commands equally often
#   same   - every card is 7, so only the counts and NONE lines tell answers apart
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**9
lo, hi = {"random": (1, M), "empty": (1, 99), "top": (1, 9), "big": (M - 1000, M), "same": (7, 7)}.get(mode, (1, 999))
card = lambda: rng.randint(lo, hi)
deck = [card() for _ in range(n)]
cmds = []
turn = 0
for i in range(q):
    if mode == "top":
        cmds.append(f"top {card()}")
        continue
    r = rng.random()
    if mode == "empty":
        kind = "top" if r < 0.1 else ("bottom" if r < 0.2 else ("draw-top" if r < 0.6 else "draw-bottom"))
    elif mode == "ends":
        if r < 0.4:
            kind = "top" if r < 0.2 else "bottom"
        else:
            kind = "draw-top" if turn % 2 == 0 else "draw-bottom"
            turn += 1
    else:
        kind = ["top", "bottom", "draw-top", "draw-bottom"][int(r * 4)]
    cmds.append(f"{kind} {card()}" if kind in ("top", "bottom") else kind)
print(n, q)
print(" ".join(map(str, deck)))
print("\n".join(cmds))
