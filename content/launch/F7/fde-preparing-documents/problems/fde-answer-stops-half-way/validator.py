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
    need(set(c) == {"lines", "size"} and len(c["lines"]) <= 150 and 1 <= c["size"] <= 400, "lines or size out of range")
    need(not c["lines"] or c["lines"][0][0] > 0, "the first line is a heading")
    for level, text in c["lines"]:
        need(0 <= level <= 6 and text and text == " ".join(text.split()), "a level from 0 to 6, and a text with single spaces")
        need(level > 0 or len(text.split()) <= 100, "1 to 100 words in a paragraph")

need(AT == len(DATA), "extra lines at the end")
