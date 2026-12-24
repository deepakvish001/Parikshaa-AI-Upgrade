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


n = ints(1, 1, 5 * 10**4)[0]
total = 0
for i in range(n):
    s = line().strip()
    total += len(s)
    head, dot, tail = s.partition(".")
    need(dot == "." and len(tail) == 2 and tail.isdigit() and head.isdigit(), "bad amount")
    need(head == "0" or head[0] != "0", "extra zero in front")
    need(len(s) <= 10**5, "amount too long")
need(total <= 2 * 10**5, "amounts too long in all")

need(AT == len(DATA), "extra lines at the end")
