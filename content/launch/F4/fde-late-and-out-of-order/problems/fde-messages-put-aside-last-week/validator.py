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
    need(set(c) == {"letters", "newest", "fails"} and len(c["letters"]) <= 1000, "letters, newest, fails")
    for x in c["letters"]:
        need(set(x) == {"id", "truck", "n", "kind", "value", "tries"}, "the six fields")
        need(1 <= x["n"] <= 10**6 and 1 <= x["tries"] <= 50, "n or tries out of range")
        need(x["kind"] == "target" and -30 <= x["value"] <= 10 or x["kind"] == "opened" and 1 <= x["value"] <= 20, "kind or value")
    need(len({x["id"] for x in c["letters"]}) == len(c["letters"]), "every id once")
    need(len({(x["truck"], x["n"]) for x in c["letters"]}) == len(c["letters"]), "every n of a truck once")
    need(all(1 <= v <= 10**6 for v in c["newest"].values()), "newest out of range")
    need(set(c["fails"]) <= {x["id"] for x in c["letters"]}, "fails are ids of letters")

need(AT == len(DATA), "extra lines at the end")
