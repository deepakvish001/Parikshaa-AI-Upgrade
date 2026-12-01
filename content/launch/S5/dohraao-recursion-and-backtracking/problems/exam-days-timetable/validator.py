import sys

sys.setrecursionlimit(10000)


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


tokens = sys.stdin.read().split("\n")
if tokens and tokens[-1] == "":
    tokens.pop()
lines = tokens
head = lines[0].split()
if len(head) != 3:
    fail("line 1: expected n, k and m")
n, k, m = map(int, head)
if not 1 <= n <= 120:
    fail(f"n = {n} is outside 1..120")
if not 2 <= k <= 4:
    fail(f"k = {k} is outside 2..4")
if not 0 <= m <= 1500:
    fail(f"m = {m} is outside 0..1500")
if len(lines) != 1 + n + m:
    fail(f"expected {1 + n + m} lines, got {len(lines)}")
allowed = []
for v in range(n):
    p = list(map(int, lines[1 + v].split()))
    c = p[0]
    days = p[1:]
    if not 1 <= c <= k or len(days) != c:
        fail(f"paper {v + 1}: bad list of days")
    if days != sorted(set(days)) or not all(1 <= d <= k for d in days):
        fail(f"paper {v + 1}: days must be different, increasing, in 1..k")
    mask = 0
    for d in days:
        mask |= 1 << (d - 1)
    allowed.append(mask)
adj = [[] for _ in range(n)]
seen = set()
for e in range(m):
    p = list(map(int, lines[1 + n + e].split()))
    if len(p) != 2:
        fail(f"clash {e + 1}: expected two papers")
    u, v = p
    if not (1 <= u <= n and 1 <= v <= n) or u == v:
        fail(f"clash {e + 1}: bad papers {u} {v}")
    key = (min(u, v), max(u, v))
    if key in seen:
        fail(f"clash {e + 1}: repeated pair")
    seen.add(key)
    adj[u - 1].append(v - 1)
    adj[v - 1].append(u - 1)

# Exactly one timetable: count up to 2 with a most-constrained-first search.
options = allowed[:]
day = [0] * n
found = 0
calls = 0


def fill(left):
    global found, calls
    calls += 1
    if calls > 3 * 10**6:
        fail("the uniqueness check took too long")
    if left == 0:
        found += 1
        return found >= 2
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
if found != 1:
    fail(f"{found} timetables, not exactly 1")
