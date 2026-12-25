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


n, q, cap = ints(3, 1, 10**9)
need(n <= 100000 and q <= 25000, "n must be at most 100000 and q at most 25000")
ints(n, -10**9, 10**9)
asked = False
for _ in range(q):
    row = line().split()
    need(row and row[0] in ("1", "2"), "event type must be 1 or 2")
    need(len(row) == (3 if row[0] == "1" else 4), "wrong length of an event")
    nums = [int(x) for x in row[1:]]
    if row[0] == "1":
        need(1 <= nums[0] <= n and -10**9 <= nums[1] <= 10**9, "bad update")
    else:
        need(1 <= nums[0] <= nums[1] <= n and 0 <= nums[2] <= cap, "bad ride")
        asked = True
need(asked, "there must be a ride")

need(AT == len(DATA), "extra lines at the end")
