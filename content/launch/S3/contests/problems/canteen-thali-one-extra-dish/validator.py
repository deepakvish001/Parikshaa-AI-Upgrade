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


first = line().split()
need(len(first) == 2 and all(t.isdigit() for t in first), "first line: n and k")
n, k = int(first[0]), int(first[1])
need(1 <= n <= 10**5 and 1 <= k <= 7, "n or k out of range")
for _ in range(n):
    s = line()
    need(len(s) == k and all(c in "ABCDEF." for c in s), "bad slip")

need(AT == len(DATA), "extra lines at the end")
