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


a = line().split()
need(len(a) == 2 and all(1 <= len(x) <= 8 and x.isalpha() and x.islower() for x in a), "bad names")
q, = ints(1, 1)
need(q <= 2000, "q is too large")
made = 0
runs = 0
for _ in range(q):
    p = line().split()
    if p[0] == "make":
        need(p[1] in "ABN" and 0 <= int(p[2]) <= 5 and len(p) == 3 + int(p[2]), "bad make")
        rest = p[3:]
        made += 1
    elif p[0] == "run":
        need(1 <= int(p[1]) <= made and p[2] in "ABN" and 0 <= int(p[3]) <= 5 and len(p) == 4 + int(p[3]), "bad run")
        rest = p[4:]
        runs += 1
    else:
        need(p[0] == "rename" and len(p) == 3 and p[1] in "AB", "bad line")
        rest = p[2:]
    need(all(1 <= len(x) <= 8 and x.isalpha() and x.islower() for x in rest), "bad word")
need(runs >= 1, "no run")

need(AT == len(DATA), "extra lines at the end")
