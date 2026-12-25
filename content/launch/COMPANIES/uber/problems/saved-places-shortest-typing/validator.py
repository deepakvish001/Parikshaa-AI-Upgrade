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


n, k = ints(2, 1, 2 * 10**4)
need(k <= n, "k must be at most n")
seen = set()
total = 0
for _ in range(n):
    parts = line().split()
    need(len(parts) == 2, "a name and a popularity")
    name, v = parts
    need(name.isalpha() and name.islower() and name.isascii(), "name must be lowercase letters")
    need(v.isdigit() and 1 <= int(v) <= 10**9, "popularity out of range")
    need(name not in seen, "names must differ")
    seen.add(name)
    total += len(name)
need(total <= 2 * 10**5, "names too long together")

need(AT == len(DATA), "extra lines at the end")
