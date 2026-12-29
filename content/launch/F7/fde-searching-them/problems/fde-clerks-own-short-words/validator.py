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
    need(set(c) == {"circulars", "groups", "skip", "question", "k"}, "circulars, groups, skip, question and k")
    need(len(c["circulars"]) <= 60 and len(c["groups"]) <= 20 and 1 <= c["k"] <= 20, "sizes")
    need(1 <= len(c["question"].split()) <= 15, "1 to 15 words in a question")
    ps = [p for g in c["groups"] for p in g]
    need(len(set(ps)) == len(ps) and all(2 <= len(g) <= 5 for g in c["groups"]), "2 to 5 phrases in a group, none twice")
    need(all(p == " ".join(p.lower().split()) and 1 <= len(p.split()) <= 4 for p in ps), "phrases in small letters, 1 to 4 words")
    need(len({x["id"] for x in c["circulars"]}) == len(c["circulars"]), "ids must differ")
    for x in c["circulars"]:
        need(set(x) == {"id", "date", "text"} and len(x["date"]) == 10 and len(x["text"].split()) <= 60, "a circular")

need(AT == len(DATA), "extra lines at the end")
