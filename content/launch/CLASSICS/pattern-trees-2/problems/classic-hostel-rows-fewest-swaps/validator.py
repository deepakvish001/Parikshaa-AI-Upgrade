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


n = ints(1, 1, 4 * 10**4)[0]
roll = ints(n, 1, 10**6)
need(len(set(roll)) == n, "roll numbers must be different")
seen = set()
for i in range(1, n + 1):
    for c in ints(2, 0, n):
        if c:
            need(c > i, "a junior has a larger number")
            need(c not in seen, "a student has one mentor")
            seen.add(c)
need(len(seen) == n - 1, "every student but 1 has a mentor")

need(AT == len(DATA), "extra lines at the end")
