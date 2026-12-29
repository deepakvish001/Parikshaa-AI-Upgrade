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
def num(v):
    p = v.split(".")
    need(len(p) == 3 and all(x.isdigit() and 0 <= int(x) <= 99 and str(int(x)) == x for x in p), "a version has three numbers from 0 to 99")
    return tuple(map(int, p))
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"release", "installed"}, "release and installed")
    need(len(c["release"]) <= 40 and len(c["installed"]) <= 60, "too many programs")
    for v in c["installed"].values():
        num(v)
    for name, p in c["release"].items():
        need(set(p) == {"version", "needs"} and name not in p["needs"], "a program")
        need(name not in c["installed"] or num(p["version"]) >= num(c["installed"][name]), "never older than installed")
        for v in p["needs"].values():
            num(v)

need(AT == len(DATA), "extra lines at the end")
