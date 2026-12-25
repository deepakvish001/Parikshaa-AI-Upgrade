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


s, q = ints(2, 1)
need(4 <= s <= 1000 and q <= 5000, "s or q out of range")
ints(s, 0, 1000000000)
pairs = 0
for _ in range(q):
    row = list(map(int, line().split()))
    need(row and row[0] in (1, 2), "bad kind")
    pairs += row[0] == 2
    at = 1
    for _ in range(row[0]):
        into, k = row[at], row[at + 1]
        need(1 <= k <= 3, "bad k")
        sheds = row[at + 2:at + 2 + k] + [into]
        need(len(set(sheds)) == k + 1 and all(1 <= x <= s for x in sheds), "bad sheds")
        need(0 <= row[at + 2 + k] <= 1000, "bad qty")
        at += k + 3
    need(at == len(row), "extra numbers")
need(pairs <= 100, "too many pairs")

need(AT == len(DATA), "extra lines at the end")
