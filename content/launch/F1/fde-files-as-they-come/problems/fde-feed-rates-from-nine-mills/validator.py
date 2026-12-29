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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(raw())
    need(set(c) == {"text"} and isinstance(c["text"], str), "text")
    need(len(c["text"]) <= 5000 and "\r" not in c["text"] and '"' not in c["text"], "text")
    for row in c["text"].split("\n"):
        need(row.strip(" ") == "" or any(ch.isalnum() for ch in row), "a line of separators only")
    for mark in ",;|":
        cut = [row.split(mark) for row in c["text"].split("\n") if row.strip(" ")]
        if len({len(x) for x in cut}) == 1 and len(cut[0]) > 1:
            need(all(x.strip() == x.strip(" ") for row in cut for x in row), "a tab at the end of a cell")

need(AT == len(DATA), "extra lines at the end")
