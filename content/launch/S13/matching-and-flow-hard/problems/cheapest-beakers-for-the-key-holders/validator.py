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


m, k = ints(2, 1, 30000)
need(m <= 16, "m is at most 16")
ints(m, 0, 10**9)
ints(m, 1, 10**5)
for i in range(k):
    parts = line().split()
    need(len(parts) == 2 and len(parts[0]) == m and set(parts[0]) <= {"0", "1"}, "a bad key string")
    need("1" in parts[0], "every chemist has a key")
    need(parts[1].isdigit() and 1 <= int(parts[1]) <= 10**6, "a bad need")

need(AT == len(DATA), "extra lines at the end")
