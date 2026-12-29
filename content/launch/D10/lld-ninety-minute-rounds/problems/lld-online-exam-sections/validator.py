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
size = {"exam": 1, "pass": 1, "section": 2, "start": 1, "answer": 3, "next": 1, "where": 1, "report": 1, "ranking": 0}


def word(x):
    need(re.fullmatch("[a-z0-9_-]{1,9}", x), "a word")


def num(x, lo, hi):
    need(re.fullmatch("0|[1-9][0-9]{0,5}", x) and lo <= int(x) <= hi, "a number out of range")


asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name in ("add", "replace"):
        ids = 2 if name == "add" else 1
        need(len(a) > ids and a[ids] in ("choice", "range", "essay"), "a kind of question")
        for x in a[:ids]:
            word(x)
        k, rest = a[ids], a[ids + 1:]
        need(len(rest) == (1 if k == "essay" else 3), "the numbers of a question")
        if k == "choice":
            word(rest[0])
            num(rest[1], 1, 100)
            num(rest[2], 0, 100)
        elif k == "range":
            num(rest[0], 0, 100000)
            num(rest[1], int(rest[0]), 100000)
            num(rest[2], 1, 100)
        else:
            num(rest[0], 1, 100)
    else:
        need(name in size and len(a) == size[name], "a command and its words")
        for x in a:
            word(x)
        if name in ("pass", "section"):
            num(a[-1], 1, 1000)
    asked += name not in ("exam", "pass")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
