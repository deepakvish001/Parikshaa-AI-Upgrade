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
word = r"[a-z0-9_-]+"
opened, asked = set(), 0
for _ in range(q):
    kind, *a = line().split(" ")
    need(all(re.fullmatch(word, x) for x in a), "words with single spaces")
    if kind in ("north", "south"):
        need(1 <= len(a) <= 6, "1 to 6 answers")
        need(kind == "south" or all(x.isdigit() and int(x) <= 99 for x in a), "a code")
        continue
    if kind == "slip":
        need(len(a) == 1 and a[0].isdigit() and int(a[0]) <= 10, "slip")
        continue
    need(len(a) == {"open": 3, "use": 2, "pay": 3, "takings": 1}.get(kind), "a command and its words")
    if kind == "open":
        need(a[2].isdigit() and 1 <= int(a[2]) <= 5, "tries")
        opened.add(a[0])
    need(a[0] in opened, "a terminal that is not open")
    need(kind not in ("open", "use") or a[1] in ("north", "south", "slip"), "a bank")
    need(kind != "pay" or a[2].isdigit() and 1 <= int(a[2]) <= 100000, "rupees")
    asked += kind in ("pay", "takings")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
