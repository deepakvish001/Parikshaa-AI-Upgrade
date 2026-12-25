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


t = ints(1, 1, 1000)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 2, "need s S")
    s, S = head[0], int(head[1])
    need(set(s) <= {"+", "-"} and 1 <= len(s) <= 10**5, "bad plan")
    need(0 <= S <= 10**10, "S out of range")
    total += len(s)
need(total <= 10**5, "the plans are too long")

need(AT == len(DATA), "extra lines at the end")
