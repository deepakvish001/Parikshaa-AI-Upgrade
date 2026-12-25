# Args: seed q [mode]. Prints one test: q commands J x, L x, T, N (players 1..100000).
# J x only for a player not in the line; L x only for a player in the line.
# Modes: random (default), rejoin (players often leave and come back at once: old tickets stay in the queue),
#        burst (several players next in turn leave together), empty (the line is often empty),
#        anti (a long line first, then leave-and-rejoin pairs: kills the search-and-remove idea).
# More modes: flicker (the next player leaves and rejoins again and again), stale (a long run of old
# tickets at the front), drain (the line empties while old tickets are still queued).
import random
import sys
from collections import deque

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode in ("flicker", "stale", "drain"):
    out = []
    if mode == "flicker":
        # a tiny line; the player next in turn leaves and rejoins (often twice) before N and T
        ids = rng.sample(range(1, 100001), 5)
        order = list(ids)
        out = [f"J {x}" for x in ids]
        while len(out) < q - 8:
            x = order.pop(0)
            for _ in range(rng.randint(1, 2)):
                out += [f"L {x}", f"J {x}"]
            order.append(x)
            y = order[0]
            out += ["N", "T"]
            order.append(order.pop(0))
    elif mode == "stale":
        # almost everyone at the front leaves: stale tickets must be thrown away, not stepped over
        m = q * 2 // 5
        ids = rng.sample(range(1, 100001), m)
        out = [f"J {x}" for x in ids] + [f"L {x}" for x in ids[:m - 3]]
        while len(out) < q:
            out.append("T" if rng.random() < 0.6 else "N")
    else:
        # the line keeps becoming empty while old tickets are still queued
        while len(out) < q - 12:
            ids = rng.sample(range(1, 8), rng.randint(1, 4))
            out += [f"J {x}" for x in ids]
            if rng.random() < 0.5:
                out.append("T")
            rng.shuffle(ids)
            out += [f"L {x}" for x in ids] + [rng.choice("TN"), rng.choice("TN")]
    out = out[:q]
    print(len(out))
    print("\n".join(out))
    sys.exit()
pool = list(range(1, 100001)) if mode != "anti" else list(range(1, 45001))
rng.shuffle(pool)
inline = []          # players in the line (any order), for random picks
where = {}           # player -> index in inline
order = deque()      # turn order, only for modes that need the front (burst)
cmds = []
out_count = 0


def add(x):
    where[x] = len(inline)
    inline.append(x)


def remove(x):
    i = where.pop(x)
    last = inline.pop()
    if last != x:
        inline[i] = last
        where[last] = i


def free_player():
    while True:
        x = rng.choice(pool) if mode in ("rejoin", "anti") or rng.random() < 0.3 else pool[len(where) % len(pool)]
        if x not in where:
            return x


k = 0
while k < q:
    room = q - k
    if mode == "anti" and k < 45000 and k < q * 9 // 20:
        x = pool[k]
        cmds.append(f"J {x}")
        add(x)
        k += 1
        continue
    if mode == "anti":
        if room >= 2 and inline and rng.random() < 0.97:
            x = rng.choice(inline)
            cmds.append(f"L {x}")
            cmds.append(f"J {x}")
            k += 2
        else:
            cmds.append("T")
            k += 1
        continue
    if mode == "burst" and inline and room >= 4 and rng.random() < 0.15:
        # several players leave together: the next few in turn order (tracked roughly by the order deque)
        cnt = 0
        while order and cnt < 3 and k < q - 1:
            x = order.popleft()
            if x in where:
                cmds.append(f"L {x}")
                remove(x)
                k += 1
                cnt += 1
        cmds.append("T")
        k += 1
        continue
    w = {"random": (4, 2, 3, 1), "rejoin": (4, 3, 3, 1), "burst": (5, 1, 3, 1), "empty": (2, 3, 3, 2)}[mode]
    r = rng.random() * sum(w)
    if r < w[0] or not inline and r < w[0] + w[1]:
        x = free_player()
        cmds.append(f"J {x}")
        add(x)
        order.append(x)
    elif r < w[0] + w[1]:
        x = rng.choice(inline)
        cmds.append(f"L {x}")
        remove(x)
        if mode == "rejoin" and room >= 2 and rng.random() < 0.6:
            cmds.append(f"J {x}")
            add(x)
            k += 1
    elif r < w[0] + w[1] + w[2]:
        cmds.append("T")
        if order:
            order.rotate(-1)
    else:
        cmds.append("N")
    k += 1
if not any(c[0] in "TN" for c in cmds):
    cmds[-1] = "N"  # make sure something is printed (a replaced L or J never breaks the rules)
print(len(cmds))
print("\n".join(cmds))
