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


n, k, c = ints(3, 1, 5 * 10**4)
need(k <= n and c <= n, "k and c must be at most n")
count = {}
for _ in range(n):
    s, a, b = ints(3, 0, 10**5)
    need(1 <= s <= n, "station out of range")
    need(a <= 500 and 1 <= b <= 500, "a or b out of range")
    count[s] = count.get(s, 0) + 1
need(sum(min(v, c) for v in count.values()) >= k, "no valid team")

need(AT == len(DATA), "extra lines at the end")
