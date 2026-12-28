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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, k, p = ints(3, 1, 400)
    need(1 <= k <= 5 and 1 <= p <= 100, "k from 1 to 5 and p from 1 to 100")
    total += n
    for _ in range(n):
        s = line()
        need(1 <= len(s) <= 400, "a page has 1 to 400 characters")
        need(all(32 <= ord(ch) <= 126 for ch in s), "printable ASCII only")
        need(any(ch.isalnum() for ch in s), "a page has a letter or a digit")
need(total <= 2000, "the sum of n is at most 2000")

need(AT == len(DATA), "extra lines at the end")
