# Args: seed n q [mode]. Prints one test: n songs (1..9999) and q commands.
# Modes: random (default: add, del, next and first mixed),
#        deletes (mostly del: the playlist often empties and is refilled by add),
#        headdel (first and del often: the first song is removed again and again),
#        wrap (mostly next and del: the current song often passes the last song),
#        farmid (q / 2 next commands, then only del: the current song stays far from the first song),
#        grow (only add and next: the playlist grows to n + q songs).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

WEIGHTS = {
    "random": {"add": 3, "del": 3, "next": 3, "first": 1},
    "deletes": {"add": 2, "del": 6, "next": 1, "first": 1},
    "headdel": {"add": 2, "del": 4, "next": 2, "first": 3},
    "wrap": {"add": 1, "del": 3, "next": 5, "first": 1},
    "grow": {"add": 1, "next": 1},
}


def song():
    return rng.randint(1, 9999)


lines = [f"{n} {q}", " ".join(str(song()) for _ in range(n))]
if mode == "farmid":
    half = q // 2
    cmds = ["next"] * half + ["del"] * (q - half)
else:
    w = WEIGHTS[mode]
    names = list(w)
    cmds = rng.choices(names, weights=[w[c] for c in names], k=q)
for c in cmds:
    lines.append(f"add {song()}" if c == "add" else c)
print("\n".join(lines))
