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
kinds = {"team": "tb", "sign": "tpsf", "cancel": "tps", "fee": "psf", "squad": "ts", "career": "p", "spent": "ts", "earned": "p"}
low = {"b": (1, 10**9), "f": (1, 10**6), "s": (2000, 2099)}
made, shown = set(), 0
for _ in range(q):
    what, *r = line().split(" ")
    need(what in kinds and len(r) == len(kinds[what]), "a command and its words")
    for k, x in zip(kinds[what], r):
        if k in low:
            need(x.isdigit() and low[k][0] <= int(x) <= low[k][1], "a number out of range")
        else:
            need(re.fullmatch(r"[a-z0-9_-]{1,12}", x), "a name")
            need(k != "t" or (x in made) == (what != "team"), "a team is made once, before its use")
    if what == "team":
        made.add(r[0])
    shown += what != "team"
need(shown > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
