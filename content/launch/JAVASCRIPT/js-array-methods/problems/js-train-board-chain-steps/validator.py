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


n = ints(1, 1, 100)[0]
for _ in range(n):
    p = line().split(" ")
    need(len(p) == 3 and p[0].isalnum(), "bad train")
    need(1 <= int(p[1]) <= 20 and 0 <= int(p[2]) <= 500, "bad number")
q = ints(1, 1, 300)[0]
count, shows = 1, 0
for _ in range(q):
    p = line().split(" ")
    need(p[0] in ("late", "half", "add", "sort", "first", "show"), "bad command")
    need(len(p) == (2 if p[0] == "show" else 3) and 0 <= int(p[1]) < count, "bad view")
    if p[0] == "show":
        shows += 1
        continue
    if p[0] == "sort":
        need(p[2] in ("platform", "delay"), "bad field")
    else:
        need(0 <= int(p[2]) <= {"half": 1, "first": 100}.get(p[0], 500), "bad value")
    count += 1
need(shows > 0, "no show")

need(AT == len(DATA), "extra lines at the end")
