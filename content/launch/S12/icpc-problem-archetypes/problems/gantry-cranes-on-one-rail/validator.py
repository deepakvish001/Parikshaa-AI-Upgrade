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


head = ints(4, 0, 10**9)
n, q, g, length = head
need(1 <= n <= 30000 and 1 <= q <= 30000 and g >= 1, "n, q or g out of range")
pos = ints(n, 0, length)
need(all(pos[k] + g <= pos[k + 1] for k in range(n - 1)), "cranes are too close at the start")
asked = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 2 and parts[0] in ("1", "2") and len(parts) == (3 if parts[0] == "1" else 2), "bad command")
    need(1 <= int(parts[1]) <= n, "crane out of range")
    if parts[0] == "1":
        need(0 <= int(parts[2]) <= 10**9, "x out of range")
    else:
        asked += 1
need(asked >= 1, "no command of type 2")

need(AT == len(DATA), "extra lines at the end")
