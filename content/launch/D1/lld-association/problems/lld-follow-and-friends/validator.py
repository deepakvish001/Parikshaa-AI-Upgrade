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
size = {"follow": 2, "unfollow": 2, "block": 2, "unblock": 2, "following": 1, "followers": 1, "friends": 1, "suggestions": 1}
for _ in range(q):
    what, *rest = line().split(" ")
    need(what in size and len(rest) == size[what], "a command and its names")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", x) for x in rest), "a name")

need(AT == len(DATA), "extra lines at the end")
