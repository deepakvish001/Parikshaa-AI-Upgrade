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


first = line().split()
r, cap = int(first[0]), int(first[1])
need(1 <= r <= 1000 and 1 <= cap <= 10 ** 12, "r or cap out of range")
total = 0
for _ in range(r):
    part = line().split()
    kind, k = part[0], int(part[1])
    need(kind in ("I", "L", "M", "D"), "unknown kind")
    need(k >= 0 and len(part) == k + 2, "wrong length")
    total += k
    need(total <= 20000, "too many entries")
    top = 10 ** 9 if kind in ("I", "D") else 10 ** 12
    need(all(-top <= int(x) <= top for x in part[2:]), "entry out of range")

need(AT == len(DATA), "extra lines at the end")
