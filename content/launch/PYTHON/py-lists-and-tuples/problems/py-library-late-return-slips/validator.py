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


n, k = ints(2, 0)
need(1 <= n <= 1000 and k <= n, "n or k is out of range")
titles = line().split()
need(len(titles) == n and all(1 <= len(t) <= 8 and t.isalpha() and t.islower() for t in titles), "bad titles")
for count in (k, n):
    days = line().split()
    need(len(days) == count and all(d.isdigit() and 1 <= int(d) <= 365 for d in days), "bad days")

need(AT == len(DATA), "extra lines at the end")
