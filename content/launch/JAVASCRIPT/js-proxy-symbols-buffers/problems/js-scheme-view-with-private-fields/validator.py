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


p, r, pin, b, q = ints(5, 0)
need(p <= 1000 and r <= 100 and pin <= 9999 and 1 <= b <= 5 and 1 <= q <= 2000, "a number is out of range")
names = ("principal", "rate", "interest", "deposit", "bonus", "note", "_pin", "_log")
for _ in range(q):
    s = line().split()
    need(len(s) >= 2 and s[0] in ("read", "write", "has", "del", "keys"), "bad operation")
    need(0 <= int(s[1]) <= b, "bad target")
    need(len(s) == {"keys": 2, "write": 4}.get(s[0], 3), "bad operation")
    if s[0] == "keys":
        continue
    need(s[2] in names, "bad name")
    if s[0] == "write":
        need(0 <= int(s[3]) <= 1000, "bad value")
    if s[0] == "del" and s[1] == "0":
        need(s[2] in ("bonus", "note", "_pin", "_log"), "this field stays in the scheme")

need(AT == len(DATA), "extra lines at the end")
