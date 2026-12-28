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
tn = tm = 0
ok = set("abcdefghijklmnopqrstuvwxyz ")
for _ in range(t):
    L, n, m = ints(3, 1, 2000)
    need(2 <= L <= 6 and L <= n, "L from 2 to 6 and N at least L")
    tn += n
    tm += m
    seen = set()
    for _ in range(n):
        row = line()
        lab, _, text = row.partition(" ")
        need(lab.isdigit() and int(lab) < L, "a label from 0 to L-1")
        seen.add(int(lab))
        need(1 <= len(text) <= 300 and set(text) <= ok, "a text of 1 to 300 letters and spaces")
    need(len(seen) == L, "every language has a training line")
    for _ in range(m):
        text = line()
        need(1 <= len(text) <= 300 and set(text) <= ok, "a text of 1 to 300 letters and spaces")
need(tn <= 6000 and tm <= 6000, "at most 6000 training and 6000 test lines")

need(AT == len(DATA), "extra lines at the end")
