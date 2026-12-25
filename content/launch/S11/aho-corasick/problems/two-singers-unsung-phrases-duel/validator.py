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


k, m, q = ints(3, 1, 10**4)
need(k <= 6, "k too big")
abc = set("abcdef"[:k])
words = []
for _ in range(m):
    w = line()
    need(w != "" and set(w) <= abc, "bad phrase")
    words.append(w)
need(sum(map(len, words)) <= 50000, "phrases too long in total")
kids, bad = [{}], [False]
for w in words:
    u = 0
    for ch in w:
        if ch not in kids[u]:
            kids[u][ch] = len(kids)
            kids.append({})
            bad.append(False)
        u = kids[u][ch]
    bad[u] = True
fail = [0] * len(kids)
order = [0]
for u in order:
    for ch, v in kids[u].items():
        f = fail[u]
        while f and ch not in kids[f]:
            f = fail[f]
        fail[v] = kids[f].get(ch, 0) if u else 0
        bad[v] = bad[v] or bad[fail[v]]
        order.append(v)
total = 0
for _ in range(q):
    t = line()
    need(t != "" and set(t) <= abc, "bad opening")
    total += len(t)
    u = 0
    for ch in t:
        while u and ch not in kids[u]:
            u = fail[u]
        u = kids[u].get(ch, 0)
        need(not bad[u], "an opening holds a banned phrase")
need(total <= 10**5, "openings too long in total")

need(AT == len(DATA), "extra lines at the end")
