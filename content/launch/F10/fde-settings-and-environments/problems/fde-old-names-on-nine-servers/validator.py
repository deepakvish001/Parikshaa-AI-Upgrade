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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"file", "renames"}, "file and renames")
    f, rs = c["file"], c["renames"]
    need(len(f) <= 20 and len(rs) <= 15, "too many names or renames")
    need(all(v is not None for v in f.values()), "a null value")
    olds, news, kind = [], [], {k: type(v) for k, v in f.items()}
    for r in rs:
        need(set(r) <= {"old", "new", "times"} and r["old"] != r["new"], "old, new and times")
        need(r["old"] not in olds and r["new"] not in news and r["new"] not in olds, "a name used twice or in a circle")
        olds.append(r["old"])
        news.append(r["new"])
        a, b = kind.get(r["old"]), kind.get(r["new"])
        need(a is None or b is None or a is b, "two types under one name")
        if "times" in r:
            need(1 <= r["times"] <= 1000 and a in (None, int) and b in (None, int), "times on something that is no number")
            need(max(f.get(r["old"], 0), f.get(r["new"], 0)) <= 10**6 and min(f.get(r["old"], 0), f.get(r["new"], 0)) >= 0, "a number out of range")
        if b is None and a is not None:
            kind[r["new"]] = a

need(AT == len(DATA), "extra lines at the end")
