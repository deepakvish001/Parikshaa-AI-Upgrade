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


n, q, s = ints(3, 1, 3 * 10**4)
need(s <= 8, "s is at most 8")
for _ in range(s):
    ints(3, 0, s - 1)
word = line().strip()
need(len(word) == n and set(word) <= set("RGB"), "a border of n colours")
asked = 0
for _ in range(q):
    part = line().split()
    need(len(part) == 4 and part[0] in ("1", "2"), "an order")
    need(1 <= int(part[1]) <= int(part[2]) <= n, "a range")
    if part[0] == "1":
        need(sorted(part[3]) == ["B", "G", "R"], "three colours once each")
    else:
        asked += 1
        need(0 <= int(part[3]) < s, "a state")
need(asked > 0, "an order of type 2")

need(AT == len(DATA), "extra lines at the end")
