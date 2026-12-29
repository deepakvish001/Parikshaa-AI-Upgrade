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
    need(set(c) == {"k", "people", "parts", "finds", "steps"}, "k, people, parts, finds and steps")
    need(1 <= c["k"] <= 5 and 1 <= len(c["parts"]) <= 30 and 1 <= len(c["steps"]) <= 60, "a size out of range")
    ids = {p["id"] for p in c["parts"]}
    need(len(ids) == len(c["parts"]) and all(p["rev"] >= 1 for p in c["parts"]), "each part once")
    need(all(set(f) <= ids and len(set(f)) == len(f) for f in c["finds"].values()), "a search finds each part once")
    for s in c["steps"]:
        need(s.get("who") in c["people"] and isinstance(s["ask"], str) if "ask" in s else (s.get("edit") or s.get("share")) in ids, "a step names a person or a part")

need(AT == len(DATA), "extra lines at the end")
