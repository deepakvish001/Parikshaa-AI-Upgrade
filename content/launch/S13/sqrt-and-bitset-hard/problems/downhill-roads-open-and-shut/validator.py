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


n, m, q = ints(3, 1, 50000)
need(2 <= n <= 9999 and q <= 40000, "n is 2 to 9999 and q at most 40000")
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a < b, "a road goes to a larger number")
asked = 0
for _ in range(q):
    call = ints(None, 1, 50000)
    if call[0] == 1:
        need(len(call) == 2 and call[1] <= m, "a change names one road")
    else:
        need(call[0] == 2 and len(call) == 3 and max(call[1:]) <= n, "a question names two crossings")
        asked += 1
need(asked > 0, "at least one question")

need(AT == len(DATA), "extra lines at the end")
