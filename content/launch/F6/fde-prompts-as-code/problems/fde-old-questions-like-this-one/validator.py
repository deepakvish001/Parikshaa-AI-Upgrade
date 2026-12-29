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
    need(set(c) == {"question", "library", "k", "per_kind"}, "question, library, k and per_kind")
    need(1 <= c["k"] <= 10 and 1 <= c["per_kind"] <= 10 and len(c["question"]) <= 300, "k, per_kind or question out of range")
    need(len(c["library"]) <= 300 and len({q["id"] for q in c["library"]}) == len(c["library"]), "at most 300 old questions, no id twice")
    for q in c["library"]:
        need(set(q) == {"id", "day", "kind", "text"} and type(q["id"]) is int and type(q["day"]) is int and len(q["text"]) <= 300, "a bad old question")

need(AT == len(DATA), "extra lines at the end")
