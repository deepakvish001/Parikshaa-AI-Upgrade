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


n, q = ints(2, 1, 50000)
ints(n, 1, 10**6)
for _ in range(q):
    parts = line().split()
    need(parts and parts[0] in ("1", "2", "3", "4"), "bad command")
    c = int(parts[0])
    need(len(parts) == {1: 2, 2: 1, 3: 3, 4: 2}[c], "wrong number of values")
    for v in parts[1:]:
        need(0 <= int(v) <= 10**9 if c == 1 else 1 <= int(v) <= n, "value out of range")

need(AT == len(DATA), "extra lines at the end")
