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
size = {"doctor": 2, "accept": 2, "release": 2, "move": 2, "leave": 1, "hand": 2, "patients": 1, "whose": 1}
made, shown = set(), 0
for _ in range(q):
    what, *r = line().split(" ")
    need(what in size and len(r) == size[what], "a command and its words")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", x) for x in r), "a name")
    if what == "doctor":
        need(r[0] not in made and r[1].isdigit() and 1 <= int(r[1]) <= 100, "a new doctor and a limit")
        made.add(r[0])
        continue
    shown += 1
    used = {"accept": [r[0]], "release": [r[0]], "patients": [r[0]], "move": r[1:], "hand": r}.get(what, [])
    need(all(d in made for d in used), "a doctor that was not made")
need(shown > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
