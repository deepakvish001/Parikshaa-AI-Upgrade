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


n, d = ints(2, 1, 65536)
need(n * d <= 65536 and d & (d - 1) == 0, "n*D too large or D not a power of two")
left = [0] * (n + 1)
right = [0] * (n + 1)
for i in range(n * d):
    a, c = ints(2, 1, n)
    left[a] += 1
    right[c] += 1
need(all(left[i] == d and right[i] == d for i in range(1, n + 1)), "everyone needs exactly D bookings")

need(AT == len(DATA), "extra lines at the end")
