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


q = ints(1, 1, 5000)[0]
made = 0
shown = 0
for _ in range(q):
    p = line().split()
    if p[0] == "M":
        need(len(p) == 3 and p[1] in ("add", "cap", "rise", "echo") and abs(int(p[2])) <= 10**9, "M")
        made += 1
    elif p[0] == "U":
        need(len(p) == 3 and 1 <= int(p[1]) <= made and abs(int(p[2])) <= 10**9, "U")
        shown += 1
    else:
        need(p[0] == "C", "op")
        m = int(p[1])
        need(1 <= m <= 5 and len(p) == 3 + m and abs(int(p[-1])) <= 10**9, "C")
        need(all(1 <= int(t) <= made for t in p[2:-1]), "i")
        shown += 1
need(shown >= 1, "nothing printed")

need(AT == len(DATA), "extra lines at the end")
