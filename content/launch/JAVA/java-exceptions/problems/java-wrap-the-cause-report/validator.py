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


q = int(line())
need(1 <= q <= 2000, "q")
for _ in range(q):
    p = line().split()
    k = int(p[0])
    need(1 <= k <= 8 and len(p) == 2 * k + 1, "k")
    for i in range(k):
        name, code = p[1 + 2 * i], p[2 + 2 * i]
        need(1 <= len(name) <= 8 and name.isalpha() and name.islower(), "name")
        if code.lstrip("-").isdigit():
            need(-99 <= int(code) <= 99 and str(int(code)) == code, "number")
        else:
            need(1 <= len(code) <= 8 and code.isalpha() and code.islower(), "word")

need(AT == len(DATA), "extra lines at the end")
