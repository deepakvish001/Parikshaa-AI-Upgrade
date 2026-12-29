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
order, loggers, asked = {}, set(), 0
word_of = re.compile(r"[a-z0-9_-]{1,14}")
for _ in range(q):
    word, *a = line().split(" ")
    need(word in ("area", "every", "chain", "level", "log", "page"), "a command")
    need(all(word_of.fullmatch(x) for x in a) and a, "words of small letters, digits, _ and -")
    if word in ("area", "every"):
        need(a[0] not in order, "a new name")
        order[a[0]] = len(order)
    elif word != "page":
        need(a[0] in order, "a known handler")
    if word == "area":
        need(len(a) == 5 and a[2] in ("1", "2", "3", "4") and a[4] in ("go", "stop"), "an area logger")
        loggers.add(a[0])
    elif word == "every":
        need(len(a) == 3 and len(a[1]) == 1 and "2" <= a[1] <= "9", "a counting handler")
    elif word == "chain":
        need(2 <= len(a) <= 6 and all(x in order for x in a), "2 to 6 known handlers")
        need(all(order[x] < order[y] for x, y in zip(a, a[1:])), "each was made later")
    elif word == "level":
        need(len(a) == 2 and a[0] in loggers and a[1] in ("1", "2", "3", "4"), "a level")
    elif word == "log":
        need(len(a) >= 4 and a[1] in ("1", "2", "3", "4") and len(" ".join(a[3:])) <= 30, "a log line")
    else:
        need(len(a) == 1, "one page")
    asked += word in ("log", "page")
need(len(order) <= 50, "at most 50 handlers")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
