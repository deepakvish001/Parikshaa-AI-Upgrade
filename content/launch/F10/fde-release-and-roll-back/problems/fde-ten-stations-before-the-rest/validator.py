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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"stations", "releases"}, "stations and releases")
    need(1 <= len(c["stations"]) <= 40 and 1 <= len(c["releases"]) <= 12, "how many")
    board = set()
    for r in c["releases"]:
        need(set(r) == {"version", "percent", "needs_model", "state"}, "the fields of a release")
        num(r["version"])
        need(r["version"] not in board, "versions differ")
        board.add(r["version"])
        need(0 <= r["percent"] <= 100 and 1 <= r["needs_model"] <= 9 and r["state"] in ("open", "paused", "withdrawn"), "a release")
    for s in c["stations"]:
        need(set(s) == {"name", "runs", "model", "lane"} and s["runs"] in board, "a station")
        need(1 <= s["model"] <= 9 and s["lane"] in ("early", "careful", "normal"), "a station")

need(AT == len(DATA), "extra lines at the end")
