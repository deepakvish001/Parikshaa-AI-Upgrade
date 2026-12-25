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


w = ints(1, 1, 20000)[0]
total = 0
for i in range(w + 1):
    s = line().strip()
    need(s != "" and all("a" <= c <= "z" for c in s), "only lowercase letters")
    if i < w:
        need(len(s) <= 50, "code too long")
        total += len(s)
    else:
        need(len(s) <= 10**5, "stream too long")
need(total <= 10**5, "codes too long together")

need(AT == len(DATA), "extra lines at the end")
