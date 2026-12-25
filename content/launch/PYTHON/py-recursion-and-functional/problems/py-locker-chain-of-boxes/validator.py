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


t = line().split()
need(2 <= len(t) <= 60000, "bad size")
level = 0
for i, x in enumerate(t):
    if x == "[":
        level += 1
        need(level <= 20000, "too deep")
    elif x == "]":
        level -= 1
        need(level > 0 or i == len(t) - 1, "closes early")
    else:
        need(level > 0 and -1000 <= int(x) <= 1000, "bad number")
need(t[0] == "[" and level == 0, "not one box")

need(AT == len(DATA), "extra lines at the end")
