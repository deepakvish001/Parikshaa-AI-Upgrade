# Args: seed n k density [mode]. Prints one test with exactly one valid timetable.
# A hidden timetable is drawn first; clashes are only added between papers on different days of it,
# and every paper's free days include its own day, so the hidden timetable is always valid.
# Then, while a second timetable exists, a rule is added that the hidden one keeps but the second
# one breaks (a clash if possible, else one free day fewer), until the timetable is unique.
# density: about how many clashes per paper (x10). Modes:
#   random (default): free lists of 2..k days.
#   chains: the anti test. Groups of 4 papers a - b - c - f in a chain of clashes, days {1, 2},
#           f fixed to day 1. The numbering puts every chain's free end a first, then all b, then
#           all c, then all f, so a search in number order finds every wrong guess only at the end.
#   wide: free lists of all k days (fewer hints, more clashes needed).
#   rchains: chains with the numbering reversed (all f first, then c, b, a), so a search from the
#            highest paper number down finds every wrong guess only at the end.
#   gadgets: copies of a 6-paper block (the second sample) in which the most constrained paper's
#           first free day is wrong, so a search that never undoes a choice fails in every block.
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, density = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def solutions(n, k, allowed, adj, limit):
    """Up to `limit` timetables, by a most-constrained-first search with forward checking."""
    options = allowed[:]
    day = [0] * n
    found = []

    def fill(left):
        if left == 0:
            found.append(day[:])
            return len(found) >= limit
        v = min((u for u in range(n) if day[u] == 0), key=lambda u: bin(options[u]).count("1"))
        for d in range(1, k + 1):
            bit = 1 << (d - 1)
            if not options[v] & bit:
                continue
            day[v] = d
            changed = []
            dead = False
            for u in adj[v]:
                if day[u] == 0 and options[u] & bit:
                    options[u] ^= bit
                    changed.append(u)
                    if options[u] == 0:
                        dead = True
            if not dead and fill(left - 1):
                return True
            for u in changed:
                options[u] |= bit
            day[v] = 0
        return False

    fill(n)
    return found


edges = set()
GADGET_FREE = [0b101, 0b101, 0b101, 0b011, 0b110, 0b011]
GADGET_DAY = [3, 3, 1, 1, 2, 2]
GADGET_CLASH = [(0, 2), (0, 3), (0, 5), (1, 2), (1, 3), (1, 4), (2, 4), (2, 5), (3, 4)]
if mode == "gadgets":
    sol = [0] * n
    allowed = [0] * n
    for b in range(n // 6):
        for t in range(6):
            sol[6 * b + t] = GADGET_DAY[t]
            allowed[6 * b + t] = GADGET_FREE[t]
        for u, v in GADGET_CLASH:
            edges.add((6 * b + u, 6 * b + v))
    for v in range(6 * (n // 6), n):
        sol[v] = rng.randint(1, k)
        allowed[v] = 1 << (sol[v] - 1)
elif mode in ("chains", "rchains"):
    g = n // 4
    # paper numbers: a_j = j, b_j = g + j, c_j = 2g + j, f_j = 3g + j (0-based); wrong guess first: a's true day is 2
    sol = [0] * n
    allowed = [0] * n
    for j in range(g):
        a, b, c, f = j, g + j, 2 * g + j, 3 * g + j
        sol[f], sol[c], sol[b], sol[a] = 1, 2, 1, 2
        for v in (a, b, c):
            allowed[v] = 0b11
        allowed[f] = 0b01
        edges.update({(a, b), (b, c), (c, f)})
    for v in range(4 * g, n):  # papers left over: fixed, no clashes
        sol[v] = rng.randint(1, k)
        allowed[v] = 1 << (sol[v] - 1)
    if mode == "rchains":
        sol.reverse()
        allowed.reverse()
        edges = {(n - 1 - v, n - 1 - u) for u, v in edges}
else:
    sol = [rng.randint(1, k) for _ in range(n)]
    allowed = []
    for v in range(n):
        mask = 1 << (sol[v] - 1)
        if mode == "wide":
            mask = (1 << k) - 1
        else:
            for d in range(1, k + 1):
                if rng.random() < 0.5:
                    mask |= 1 << (d - 1)
        allowed.append(mask)
    target = n * density // 10
    tries = 0
    while len(edges) < target and tries < 100 * target + 100:
        tries += 1
        u, v = rng.randrange(n), rng.randrange(n)
        if u != v and sol[u] != sol[v]:
            edges.add((min(u, v), max(u, v)))


def adjacency():
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj


while True:
    found = solutions(n, k, allowed, adjacency(), 2)
    if len(found) == 1:
        assert found[0] == sol
        break
    alt = found[0] if found[0] != sol else found[1]
    diff = [v for v in range(n) if alt[v] != sol[v]]
    v = rng.choice(diff)
    cands = [u for u in range(n) if u != v and alt[u] == alt[v] and sol[u] != sol[v]
             and (min(u, v), max(u, v)) not in edges]
    if cands and rng.random() < 0.8:
        u = rng.choice(cands)
        edges.add((min(u, v), max(u, v)))
    else:
        allowed[v] &= ~(1 << (alt[v] - 1))

edge_list = sorted(edges)
rng.shuffle(edge_list)
out = [f"{n} {k} {len(edge_list)}"]
for v in range(n):
    days = [d for d in range(1, k + 1) if allowed[v] >> (d - 1) & 1]
    out.append(" ".join(map(str, [len(days)] + days)))
for u, v in edge_list:
    if rng.random() < 0.5:
        u, v = v, u
    out.append(f"{u + 1} {v + 1}")
print("\n".join(out))
