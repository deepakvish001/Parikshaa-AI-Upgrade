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


n, m, k = ints(3, 1, 10**5)
need(k <= n, "k above n")
need(m <= 30000, "too many jingles")
show = line()
need(len(show) == n and set(show) <= set("abcdefghijklmnopqrstuvwxyz"), "bad recording")
total = 0
for _ in range(m):
    w = line()
    need(w != "" and set(w) <= set("abcdefghijklmnopqrstuvwxyz"), "bad jingle")
    total += len(w)
need(total <= 10**5, "jingles too long in total")

need(AT == len(DATA), "extra lines at the end")
