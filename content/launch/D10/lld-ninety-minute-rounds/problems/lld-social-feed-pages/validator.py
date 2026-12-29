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
q = ints(1, 1, 1000)[0]
size = {"net": "w", "join": "w", "follow": "ww", "unfollow": "ww", "block": "ww", "unblock": "ww", "post": "ww",
        "edit": "wiw", "delete": "wi", "hide": "wi", "noword": "ww", "noauthor": "ww", "page": "wns", "newer": "wn"}
low, high = {"i": 1, "n": 0, "s": 1}, {"i": 1000, "n": 1000, "s": 50}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == len(size[name]), "a command and its words")
    for x, form in zip(a, size[name]):
        if form == "w":
            need(re.fullmatch("[a-z0-9_-]{1,12}", x), "a word")
        else:
            need(re.fullmatch("0|[1-9][0-9]{0,3}", x) and low[form] <= int(x) <= high[form], "a number out of range")
    asked += name != "net"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
