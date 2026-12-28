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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "V beam longest alpha")
    v, beam, longest = (int(x) for x in head[:3])
    need(2 <= v <= 200 and 1 <= beam <= 50 and 1 <= longest <= 40 and 0 <= float(head[3]) <= 2, "sizes out of range")
    total += v * v
    for _ in range(v):
        row = line().split()
        need(len(row) == v and all(-20 <= float(x) <= 0 for x in row), "V numbers from -20 to 0")
need(total <= 40000, "the sum of V * V is at most 40000")

need(AT == len(DATA), "extra lines at the end")
