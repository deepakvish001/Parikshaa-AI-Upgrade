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


count = 0
days = 0
last = 0
while AT < len(DATA):
    text = line()
    words = text.split(" ") if text else []
    for x in words:
        need(x.lstrip("-").isdigit() and str(int(x)) == x and -1000 <= int(x) <= 1000, "bad amount")
    count += len(words)
    days += 1
    last = len(words)
need(1 <= days <= 20000, "bad number of days")
need(count <= 100000 and last > 0, "too many numbers, or the last line is empty")

need(AT == len(DATA), "extra lines at the end")
