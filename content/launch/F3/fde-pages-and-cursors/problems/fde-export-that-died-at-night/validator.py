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
    need(set(c) == {"pages", "cuts"}, "pages and cuts")
    need(1 <= len(c["pages"]) <= 30 and all(len(p) <= 20 for p in c["pages"]), "pages out of range")
    need(len(c["cuts"]) <= 20, "at most 20 cuts")
    for cut in c["cuts"]:
        need(cut["in"] in ("page", "append", "keep", "save", "load") and 1 <= cut["nth"] <= 30, "a cut")
        need(("wrote" in cut) == (cut["in"] == "append") and 0 <= cut.get("wrote", 0) <= 20, "wrote belongs to append")

need(AT == len(DATA), "extra lines at the end")
