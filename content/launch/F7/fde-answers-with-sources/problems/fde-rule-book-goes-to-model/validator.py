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
    need(set(c) == {"question", "passages", "limit"}, "question, passages and limit")
    need(1 <= c["limit"] <= 20 and len(c["passages"]) <= 40 and len(c["question"]) <= 400, "a size is out of range")
    need(len({p["id"] for p in c["passages"]}) == len(c["passages"]), "ids differ")
    for p in c["passages"]:
        need(set(p) == {"id", "title", "page", "text"} and 1 <= p["page"] <= 900, "a passage's fields")
        need(len(p["title"]) <= 400 and len(p["text"]) <= 400, "a text is too long")
        need("\t" not in p["text"] + p["title"] + c["question"], "spaces and line breaks only")

need(AT == len(DATA), "extra lines at the end")
