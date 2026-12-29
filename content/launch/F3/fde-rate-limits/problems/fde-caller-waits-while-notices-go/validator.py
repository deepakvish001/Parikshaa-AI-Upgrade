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
t = ints(1, 1, 100)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"limit", "kept", "late", "patience", "jobs"}, "limit, kept, late, patience and jobs")
    need(1 <= c["limit"] <= 100 and 0 <= c["kept"] <= c["limit"] and 0 <= c["late"] <= 60 and 1 <= c["patience"] <= 600, "a number out of range")
    need(1 <= len(c["jobs"]) <= 100 and len({j["id"] for j in c["jobs"]}) == len(c["jobs"]), "1 to 100 jobs with different ids")
    before = 0
    for j in c["jobs"]:
        need(set(j) == {"at", "id", "kind"} and j["kind"] in ("caller", "notice"), "a job has at, id and kind")
        need(before <= j["at"] <= 600, "at goes down or is out of range")
        before = j["at"]

need(AT == len(DATA), "extra lines at the end")
