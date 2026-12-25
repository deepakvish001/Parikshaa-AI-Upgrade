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


n, x = ints(2, 0)
need(1 <= n <= 500 and x <= 10**9, "n or x out of range")
seen = set()
for _ in range(n):
    name, m, p = line().split()
    need(1 <= len(name) <= 8 and name.isalpha() and name.islower() and name not in seen, "bad name")
    seen.add(name)
    need(1 <= int(m) <= 9 and 0 <= int(p) <= 10**18 and not (int(m) == 1 and int(p) == 0), "bad counter")

need(AT == len(DATA), "extra lines at the end")
