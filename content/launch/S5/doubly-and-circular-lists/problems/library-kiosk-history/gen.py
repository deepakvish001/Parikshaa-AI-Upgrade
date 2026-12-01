# Args: seed q mode [maxk]. Prints one test: q commands for the kiosk history.
# Modes:
#   random  - a mix of visits, backs and forwards with small k
#   deep    - long runs of visits, then long backs and forwards (big walks, sum of k near 10^6)
#   ends    - k is often larger than the pages on that side (tests "as far as possible")
#   branch  - back, then visit: the forward part must be thrown away, then forward is tried
#   names   - few page names, so the same name is opened many times
#   maxout  - only visits of 8-letter names: the biggest output
# The sum of all k is kept at most 10^6.
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
maxk = int(args[3]) if len(args) > 3 else 5
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"
BUDGET = 10**6
WORDS = ["home", "menu", "results", "notices", "lab", "sports", "library", "exam", "fees", "hostel", "timetab", "gallery"]


def page():
    if mode == "names":
        return rng.choice(WORDS[:3])
    if rng.random() < 0.6:
        return rng.choice(WORDS)
    return "".join(rng.choice(LETTERS) for _ in range(rng.randint(1, 8)))


lines = []
used = 0
pages_total = 1  # pages in the history (a rough count for picking k)
pos = 0
for i in range(q):
    left = q - i
    room = max(1, (BUDGET - used) // left)
    if mode == "maxout":
        c = "visit"
        k = 0
    elif mode == "deep":
        phase = (i // max(1, q // 8)) % 2
        if phase == 0 and rng.random() < 0.9:
            c = "visit"
        else:
            c = rng.choice(["back", "forward"])
        k = min(room, rng.randint(1, max(1, min(room, 2 * pages_total + 5))))
    elif mode == "ends":
        c = rng.choice(["visit", "back", "forward", "back", "forward"])
        k = min(room, rng.randint(1, maxk))
    elif mode == "branch":
        r = i % 4
        c = ["visit", "back", "visit", "forward"][r] if rng.random() < 0.8 else rng.choice(["visit", "back", "forward"])
        k = min(room, rng.randint(1, maxk))
    else:
        c = rng.choice(["visit", "visit", "back", "forward"])
        k = min(room, rng.randint(1, maxk))
    if c == "visit":
        lines.append("visit " + ("".join(rng.choice(LETTERS) for _ in range(8)) if mode == "maxout" else page()))
        pages_total += 1
    else:
        k = max(1, k)
        used += k
        lines.append(f"{c} {k}")
assert used <= BUDGET
print(q)
print("\n".join(lines))
