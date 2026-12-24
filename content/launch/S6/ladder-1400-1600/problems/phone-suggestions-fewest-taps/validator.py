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


n = ints(1, 1, 2 * 10**4)[0]
seen = set()
for _ in range(n):
    parts = line().split()
    need(len(parts) == 2, "a name and a number")
    w, c = parts
    need(1 <= len(w) <= 20 and all("a" <= x <= "z" for x in w), "a name is 1 to 20 small letters")
    need(w not in seen, "names must be different")
    need(c.isdigit() and int(c) <= 10**9, "bad number of calls")
    seen.add(w)

need(AT == len(DATA), "extra lines at the end")
