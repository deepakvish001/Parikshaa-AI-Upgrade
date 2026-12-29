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


q = ints(1, 1, 1000)[0]
quotas = 0


def number(text, lo, hi):
    need(text.isdigit() and str(int(text)) == text and lo <= int(text) <= hi, "a number out of range")


for _ in range(q):
    name, *rest = line().split(" ")
    need(name in ("quota", "book", "cancel", "status", "chart", "seats"), "a command")
    if name in ("quota", "book"):
        need(len(rest) >= 3 and rest[0] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in rest[0]), "a quota's name")
    if name == "quota":
        quotas += 1
        number(rest[1], 1, 20)
        number(rest[2], 0, 50)
        need(rest[3:] in (["all"], ["women"]) or (len(rest) == 5 and rest[3] == "from"), "a rule")
        if rest[3] == "from":
            number(rest[4], 1, 120)
    elif name == "book":
        need(len(rest) == 3 and rest[2] in ("w", "m"), "w or m")
        number(rest[1], 1, 120)
    elif name in ("cancel", "status"):
        need(len(rest) == 1, "a ticket")
        number(rest[0], 1, 1000)
    else:
        need(rest == [], "nothing more")

need(AT == len(DATA), "extra lines at the end")
