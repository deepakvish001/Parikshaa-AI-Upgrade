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


n = ints(1, 1, 60000)[0]
seen = [0] * (n + 1)
left = [0] * (n + 1)
right = [0] * (n + 1)
for i in range(1, n + 1):
    left[i], right[i] = ints(2, 0, n)
    for c in (left[i], right[i]):
        if c:
            need(c != 1, "rack 1 hangs under no rack")
            need(not seen[c], f"rack {c} hangs under two racks")
            seen[c] = 1
order = [1]
for u in order:
    order += [c for c in (left[u], right[u]) if c]
need(len(order) == n, "some rack is not under rack 1")
k = ints(1, 0, n)[0]
if k:
    gone = ints(k, 1, n)
    need(len(set(gone)) == k, "removed racks must be different")

need(AT == len(DATA), "extra lines at the end")
