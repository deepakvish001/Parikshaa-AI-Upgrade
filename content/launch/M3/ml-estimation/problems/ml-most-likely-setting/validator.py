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
    head = line().split()
    need(len(head) == 2 and head[0] in ("coin", "count", "wait", "bell"), "a known kind and n")
    kind, n = head[0], int(head[1])
    row = line().split()
    need(1 <= n <= 50000 and len(row) == n, "n values")
    total += n
    x = [float(w) for w in row]
    if kind == "coin":
        need(all(w in ("0", "1") for w in row), "coin values are 0 or 1")
    elif kind == "count":
        need(all(w.isdigit() and int(w) <= 1000 for w in row), "counts are whole numbers from 0 to 1000")
    elif kind == "wait":
        need(all(0.001 <= v <= 10000 for v in x), "waits from 0.001 to 10000")
    else:
        need(all(-10000 <= v <= 10000 for v in x) and min(x) < max(x), "bell values within 10000, two of them different")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
