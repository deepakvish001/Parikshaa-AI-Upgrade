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
    need(set(c) == {"export", "master", "rules", "golden", "before"} and len(c["export"]) <= 20000, "export, master, rules, golden and before")
    need(1 <= len(c["master"]) <= 60 and len({m["id"] for m in c["master"]}) == len(c["master"]), "1 to 60 records with different ids")
    need(1 <= len(c["rules"]) <= 8 and [r["id"] for r in c["rules"]] == ["R%d" % (k + 1) for k in range(len(c["rules"]))], "1 to 8 rules, R1, R2, ...")
    g = c["golden"]
    need(1 <= len(g) <= 60 and len({x["id"] for x in g}) == len({x["question"] for x in g}) == len(g), "1 to 60 different questions")
    for x in g:
        need(set(x) == {"id", "kind", "question", "want", "source", "replies"} and 1 <= len(x["replies"]) <= 6, "an item with 1 to 6 replies")
        need(x["want"] is None or (x["want"] and all(group and all(group) for group in x["want"])), "want is null or groups of phrases")
        need(all(set(r) == {"text", "sources"} for r in x["replies"]), "a reply has text and sources")
    need(all(isinstance(v, bool) for v in c["before"].values()), "before has true and false")

need(AT == len(DATA), "extra lines at the end")
