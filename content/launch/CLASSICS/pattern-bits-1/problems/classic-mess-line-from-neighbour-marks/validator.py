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


n = ints(1, 3, 99999)[0]
need(n % 2 == 1, "n must be odd")
marks = ints(n - 1, 1, 131071)
first = 0
for token in range(1, n + 1):
    first ^= token
for k in range(1, n - 1, 2):
    first ^= marks[k]
line = [first]
for mark in marks:
    line.append(line[-1] ^ mark)
need(sorted(line) == list(range(1, n + 1)), "the marks do not come from a queue of 1..n")

need(AT == len(DATA), "extra lines at the end")
