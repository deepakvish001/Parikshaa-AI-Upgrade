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


k = 0
k, q = ints(2, 1, 10**5)
need(k <= 5 * 10**4, "too many sections")
total = 0
for _ in range(k):
    parts = [int(x) for x in line().split()]
    need(parts and parts[0] == len(parts) - 1, "length does not match")
    need(all(1 <= x <= 10**6 for x in parts[1:]), "story id out of range")
    total += parts[0]
need(total <= 5 * 10**4, "too many stories")
for _ in range(q):
    parts = line().split()
    need(parts == ["next"] or (len(parts) == 2 and parts[0] == "mute" and 1 <= int(parts[1]) <= k), "bad operation")

need(AT == len(DATA), "extra lines at the end")
