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


import json
t = ints(1, 1, 200)[0]
n_all = m_all = 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"cards", "matches", "apart"}, "cards, matches and apart")
    ids = {x["id"] for x in c["cards"]}
    need(1 <= len(c["cards"]) <= 1000 and len(ids) == len(c["cards"]), "1 to 1000 different cards")
    need(all(set(x) == {"id", "born"} and type(x["id"]) is int and (x["born"] is None or 1900 <= x["born"] <= 2026) for x in c["cards"]), "id and born")
    need(len(c["matches"]) <= 3000 and len(c["apart"]) <= 500, "too many pairs")
    need(all(len(m) == 3 and m[0] != m[1] and m[0] in ids and m[1] in ids and 1 <= m[2] <= 100 for m in c["matches"]), "a bad match")
    need(all(len(p) == 2 and p[0] != p[1] and p[0] in ids and p[1] in ids for p in c["apart"]), "a bad apart pair")
    n_all += len(ids)
    m_all += len(c["matches"])
need(n_all <= 8000 and m_all <= 24000, "too many cards or matches in all")

need(AT == len(DATA), "extra lines at the end")
