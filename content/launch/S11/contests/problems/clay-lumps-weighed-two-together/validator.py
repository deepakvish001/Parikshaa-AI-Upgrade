import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


n, q = ints(2, 1, 30000)
need(n >= 2, "n too small")
par = list(range(n + 1))
sg = [1] * (n + 1)
off = [0] * (n + 1)
val = {}


def find(v):
    path = []
    while par[v] != v:
        path.append(v)
        v = par[v]
    for u in reversed(path):
        p = par[u]
        if p != v:
            off[u] += sg[u] * off[p]
            sg[u] *= sg[p]
            par[u] = v
    return v


asked = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 3 and parts[0] in ("+", "?"), "bad event")
    a, b = int(parts[1]), int(parts[2])
    need(1 <= a <= n and 1 <= b <= n and a != b, "bad lumps")
    if parts[0] == "?":
        need(len(parts) == 3, "bad question")
        asked += 1
        continue
    need(len(parts) == 4, "bad reading")
    s = int(parts[3])
    need(2 <= s <= 2 * 10**9, "bad s")
    ra, rb = find(a), find(b)
    if ra != rb:
        sign, shift = -sg[a] * sg[b], sg[b] * (s - off[a] - off[b])
        par[rb], sg[rb], off[rb] = ra, sign, shift
        if rb in val:
            x = (val.pop(rb) - off[rb]) * sg[rb]
            need(val.setdefault(ra, x) == x, "readings disagree")
    elif sg[a] == sg[b]:
        rest = sg[a] * (s - off[a] - off[b])
        need(rest % 2 == 0, "no integer weights")
        need(val.setdefault(ra, rest // 2) == rest // 2, "readings disagree")
    else:
        need(off[a] + off[b] == s, "readings disagree")
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
