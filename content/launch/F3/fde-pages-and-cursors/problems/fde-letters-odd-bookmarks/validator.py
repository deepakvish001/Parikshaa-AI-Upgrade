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
    need(set(c) == {"q", "pages"}, "q and pages")
    need(1 <= len(c["q"]) <= 60 and 1 <= len(c["pages"]) <= 40, "q or pages out of range")
    marks = [p["bookmark"] for p in c["pages"]]
    need(marks[-1] is None and None not in marks[:-1] and len(set(marks)) == len(marks), "bookmarks differ and only the last is null")
    need(all(1 <= len(m) <= 60 for m in marks[:-1]) and all(len(p["letters"]) <= 20 for p in c["pages"]), "a bookmark or a page is too long")

need(AT == len(DATA), "extra lines at the end")
