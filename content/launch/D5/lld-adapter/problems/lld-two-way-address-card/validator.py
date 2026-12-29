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


import re
q = ints(1, 1, 2000)[0]
size = {"card": 2, "lines": 2, "paper": 2, "change": 2, "old": 0, "new": 0, "wrap": 0, "writes": 0}
word = r"[a-z0-9_-]{1,20}"
wraps, printed = {}, 0
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) >= 2 and parts[0] in size and len(parts) == 2 + size[parts[0]], "a command and its words")
    name, who, a = parts[0], parts[1], parts[2:]
    need(re.fullmatch(word, who), "a name")
    if name in ("card", "lines", "paper"):
        need(re.fullmatch(word + "," + word, a[0]), "the first line")
        need(re.fullmatch(r"[A-Z0-9_-]{1,20}-[1-9][0-9]{5}", a[1]), "the second line")
    if name == "change":
        need(re.fullmatch(word, a[0]) and re.fullmatch(word, a[1]), "a field and a value")
    if name == "card":
        wraps[who] = 0
    need(who in wraps, "a card that was never made")
    if name == "wrap":
        wraps[who] += 1
        need(wraps[who] <= 20, "wrapped too often")
    printed += name in ("old", "new", "change", "writes")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
