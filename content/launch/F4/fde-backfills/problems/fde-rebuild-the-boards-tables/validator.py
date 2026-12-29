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
number = lambda m: int(m[:4]) * 12 + int(m[5:]) - 1
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"jobs", "loaded", "last"}, "jobs, loaded and last")
    made = [j["makes"] for j in c["jobs"]]
    need(1 <= len(made) <= 12 and len(set(made)) == len(made), "1 to 12 jobs with different names")
    need(1 <= len(c["loaded"]) <= 4 and not set(made) & set(c["loaded"]), "a loaded table is made by a job")
    for j in c["jobs"]:
        reads = [(r["table"], r["ago"]) for r in j["reads"]]
        need(1 <= len(reads) <= 5 and len(set(reads)) == len(reads), "1 to 5 different reads")
        need(all(0 <= a <= 12 for _, a in reads), "ago out of range")
    months = [m for x in c["loaded"].values() for m in x]
    need(all(1 <= len(x) <= 12 and len(set(x)) == len(x) for x in c["loaded"].values()), "1 to 12 different months")
    need(max(months) <= c["last"] and number(c["last"]) - number(min(months)) <= 35, "months out of range")

need(AT == len(DATA), "extra lines at the end")
