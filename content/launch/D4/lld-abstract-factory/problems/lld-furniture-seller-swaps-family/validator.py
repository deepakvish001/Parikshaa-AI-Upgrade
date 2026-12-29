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
size = {"wood": 1, "steel": 1, "own": 3, "want": 1, "closed": 1, "order": 0, "total": 0, "close": 0}
def number(word, lo, hi):
    need(word.isdigit() and str(int(word)) == word and lo <= int(word) <= hi, "a number out of range")
wanted = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "wood":
        number(a[0], 0, 1000)
    elif name == "steel":
        number(a[0], 0, 100)
    elif name == "own":
        need(re.fullmatch("[a-z]{1,8}", a[0]), "a word")
        number(a[1], 1, 10000)
        need(a[2] in ("none", "chair", "table", "sofa"), "missing")
    elif name == "want":
        need(re.fullmatch("[a-z]{1,8}", a[0]), "a kind")
        wanted += 1
        need(wanted <= 40, "too many pieces in one order")
    elif name == "closed":
        number(a[0], 1, 2000)
    elif name == "close":
        wanted = 0

need(AT == len(DATA), "extra lines at the end")
