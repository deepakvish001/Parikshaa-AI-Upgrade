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
ok = lambda s: s == " ".join(s.split(" ")) and s == s.strip() and "  " not in s
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"papers", "ranks"} and len(c["papers"]) <= 30 and len(c["ranks"]) <= 8, "at most 30 papers and 8 fields")
    need(len({(p["kind"], p["revision"]) for p in c["papers"]}) == len(c["papers"]), "a kind and a revision twice")
    for p in c["papers"]:
        need(set(p) == {"kind", "revision", "text", "readers"} and 1 <= p["revision"] <= 100 and len(p["text"]) <= 400 and ok(p["text"]) and len(p["readers"]) == 2, "kind, revision, text and two readers")
        need(all(v is None or (1 <= len(v) <= 40 and ok(v)) for r in p["readers"] for v in r.values()), "a value of 1 to 40 characters with single spaces")
    need(all(1 <= len(r) <= 6 and len(set(r)) == len(r) for r in c["ranks"].values()), "1 to 6 kinds in a rank, none twice")

need(AT == len(DATA), "extra lines at the end")
