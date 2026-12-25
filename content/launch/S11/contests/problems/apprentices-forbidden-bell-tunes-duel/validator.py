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


k, n, q = ints(3, 1)
need(1 <= k <= 4, "k")
need(1 <= n <= 30000 and 1 <= q <= 30000, "n or q")
letters = "abcd"[:k]
banned = [line() for _ in range(n)]
need(sum(map(len, banned)) <= 60000, "phrases too long")
openings = [line() for _ in range(q)]
need(sum(map(len, openings)) <= 60000, "openings too long")
for p in banned:
    need(p != "" and all(c in letters for c in p), "bad phrase")
child = [{}]
end = [False]
for p in banned:
    s = 0
    for c in p:
        if c not in child[s]:
            child[s][c] = len(child)
            child.append({})
            end.append(False)
        s = child[s][c]
    end[s] = True
go = [None] * len(child)
fail = [0] * len(child)
order = [0]
for s in order:
    end[s] = end[s] or end[fail[s]]
    go[s] = {}
    for c in letters:
        back = go[fail[s]][c] if s else 0
        t = child[s].get(c)
        if t is None:
            go[s][c] = back
        else:
            go[s][c] = t
            fail[t] = back
            order.append(t)
for o in openings:
    if o == "-":
        continue
    need(o != "" and all(c in letters for c in o), "bad opening")
    s = 0
    for c in o:
        s = go[s][c]
        need(not end[s], "an opening contains a banned phrase")

need(AT == len(DATA), "extra lines at the end")
