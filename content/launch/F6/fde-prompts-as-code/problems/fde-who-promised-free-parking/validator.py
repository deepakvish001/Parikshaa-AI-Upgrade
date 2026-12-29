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
SIZE = {"save": 3, "go_live": 3, "use": 3, "source": 2, "answers": 3}
for _ in range(t):
    steps = json.loads(line())
    need(1 <= len(steps) <= 300, "1 to 300 steps")
    texts = {}
    for s in steps:
        need(s[0] in SIZE and len(s) == SIZE[s[0]], "an unknown step")
        if s[0] == "save":
            need(1 <= len(s[1]) <= 30 and len(s[2]) <= 300, "a name or a text is too long")
            texts.setdefault(s[1], set()).add(s[2])
        if s[0] == "go_live":
            need(1 <= s[2] <= len(texts.get(s[1], ())), "go_live needs a version that exists")

need(AT == len(DATA), "extra lines at the end")
