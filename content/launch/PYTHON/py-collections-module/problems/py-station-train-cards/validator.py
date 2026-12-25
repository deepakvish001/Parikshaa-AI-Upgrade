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


n, q = ints(2, 1)
need(n <= 500 and q <= 4000, "n or q is too large")
seen = set()
for _ in range(n):
    number, p, late = map(int, line().split())
    need(1 <= number <= 99999 and number not in seen and 1 <= p <= 20 and 0 <= late <= 1000, "bad train")
    seen.add(number)
shows = 0
for _ in range(q):
    part = line().split()
    c = part[0]
    need(c in ("D", "M", "K", "O", "S", "W"), "unknown command")
    need(len(part) == {"D": 3, "M": 3, "K": 2, "S": 2, "O": 1, "W": 1}[c], "wrong number of words")
    if len(part) > 1:
        need(1 <= int(part[1]) <= n, "no such train")
    if c == "D":
        need(0 <= int(part[2]) <= 100, "m out of range")
    if c == "M":
        need(1 <= int(part[2]) <= 20, "platform out of range")
    shows += c in ("O", "S", "W")
need(shows >= 1, "nothing to print")

need(AT == len(DATA), "extra lines at the end")
