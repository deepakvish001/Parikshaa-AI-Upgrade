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


q = ints(1, 2, 2001)[0]
w = line().split(" ")
need(2 <= len(w) <= 21 and w[0].isdigit() and 1 <= int(w[0]) <= 200, "the limit and 1 to 20 servers")
need(len(set(w[1:])) == len(w) - 1 and all(a.isalnum() for a in w[1:]), "names must differ")
last = 0
for _ in range(q - 1):
    now, minutes = ints(2, 0, 10**6)
    need(last <= now, "the time goes back")
    need(1 <= minutes <= 1000, "minutes out of range")
    last = now

need(AT == len(DATA), "extra lines at the end")
