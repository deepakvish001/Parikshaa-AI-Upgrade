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
    need(set(c) == {"aliases", "resumes"} and len(c["aliases"]) <= 20 and len(c["resumes"]) <= 60, "at most 20 aliases and 60 resumes")
    for a, b in c["aliases"].items():
        need(a and b and a == a.strip().lower() and b == b.strip().lower(), "aliases are clean")
    for r in c["resumes"]:
        need(set(r) == {"key", "read"}, "key and read")
        for side in (r["key"], r["read"]):
            need(len(side) <= 20 and all(1 <= len(s) <= 30 and s.strip() for s in side), "at most 20 skills of 1 to 30 characters")

need(AT == len(DATA), "extra lines at the end")
