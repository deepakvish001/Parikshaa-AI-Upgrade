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
q = ints(1, 1, 400)[0]
names, asked = set(), 0
word = r"[a-z0-9_-]{1,20}"
text = r"[a-z0-9]{1,12}(?: [a-z0-9]{1,12}){0,9}"
for _ in range(q):
    row = line()
    what = row.split(" ")[0]
    if what in ("draft", "seal", "view", "notice"):
        form = {"draft": f"draft ({word})", "notice": f"notice ({word}) ([0-9]+)"}.get(what, f"{what} ({word}) ({word})")
        m = re.fullmatch(form, row)
        need(m and m[1] not in names, "a new paper")
        need(what != "notice" or 1 <= int(m[2]) <= 20, "k")
        need(what not in ("seal", "view") or m[2] in names, "a known source")
        names.add(m[1])
        continue
    if what == "find":
        need(re.fullmatch(r"find [a-z0-9]{1,12}", row), "a word to find")
    else:
        m = re.fullmatch(f"(?:read|scribble) ({word})|write ({word}) {text}|replace ({word}) ([0-9]+) {text}", row)
        need(m and (m[1] or m[2] or m[3]) in names, "a command on a known paper")
        need(m[4] is None or 1 <= int(m[4]) <= 1000, "number")
    asked += what != "scribble"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
