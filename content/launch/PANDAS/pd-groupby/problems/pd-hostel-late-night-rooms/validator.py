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


t, = ints(1, 1, 200)
total = 0
for _ in range(t):
    n, limit = ints(2, 0, 100000)
    need(n >= 1, "empty register")
    total += n
    need(total <= 3000, "too many rows")
    seen = set()
    for _ in range(n):
        name, room, late = line().split()
        need(1 <= len(name) <= 8 and name[0].islower() and name.isalnum() and name == name.lower(), "bad name")
        need(name not in seen, "name repeats")
        seen.add(name)
        need(1 <= int(room) <= 1000 and 0 <= int(late) <= 30, "out of range")

need(AT == len(DATA), "extra lines at the end")
