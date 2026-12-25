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


(q,) = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    p = line().split()
    if p and p[0] == "B":
        need(len(p) == 3 and len(p[1]) == 1 and "A" <= p[1] <= "Z" and p[2].isdigit() and 1 <= int(p[2]) <= 100, "bad berth")
    else:
        need(len(p) == 2 and p[0] in ("P", "T") and p[1].isdigit() and int(p[1]) <= (9999999999 if p[0] == "P" else 1000000000), "bad slip")

need(AT == len(DATA), "extra lines at the end")
