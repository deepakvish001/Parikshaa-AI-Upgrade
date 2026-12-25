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


q, = ints(1, 1)
need(q <= 3000, "q is too large")
for _ in range(q):
    s = line().split()
    need(len(s) >= 2 and s[0] in ("1", "2", "3") and s[1] in ("A", "D"), "bad request")
    need(len(s) == (3 if s[1] == "A" else 2), "bad length")
    if s[1] == "A":
        if s[0] == "2":
            need(s[2].isalpha() and s[2].islower() and len(s[2]) <= 10, "bad name")
        else:
            need(s[2].isdigit() and int(s[2]) <= (10**9 if s[0] == "1" else 10**18), "bad number")

need(AT == len(DATA), "extra lines at the end")
