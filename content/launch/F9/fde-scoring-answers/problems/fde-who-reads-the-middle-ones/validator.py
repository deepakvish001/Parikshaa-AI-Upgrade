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
t = ints(1, 1, 40)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"resumes", "costs", "room"} and type(c["room"]) is int and 0 <= c["room"] <= 400, "resumes, costs and room")
    need(1 <= len(c["costs"]) <= 5 and len(c["resumes"]) <= 400, "1 to 5 roles, at most 400 resumes")
    for p in c["costs"].values():
        need(set(p) == {"missed", "wasted", "read"} and all(type(v) is int and 0 <= v <= 1000000 for v in p.values()), "three costs of 0 to 1000000")
    for r in c["resumes"]:
        need(set(r) == {"role", "score", "good"} and r["role"] in c["costs"] and type(r["score"]) is int and 0 <= r["score"] <= 100 and isinstance(r["good"], bool), "a resume with a known role")

need(AT == len(DATA), "extra lines at the end")
