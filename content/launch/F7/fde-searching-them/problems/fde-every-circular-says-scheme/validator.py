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
    need(set(c) == {"circulars", "question", "k"}, "circulars, question and k")
    need(len(c["circulars"]) <= 60 and 1 <= c["k"] <= 20, "too many circulars, or k out of range")
    need(len({x["id"] for x in c["circulars"]}) == len(c["circulars"]), "ids must differ")
    need(1 <= len(c["question"].split()) <= 15, "1 to 15 words in a question")
    for x in c["circulars"]:
        need(set(x) == {"id", "subject", "text"}, "id, subject and text")
        need(len(x["subject"].split()) <= 8 and len(x["text"].split()) <= 60, "subject or text too long")

need(AT == len(DATA), "extra lines at the end")
