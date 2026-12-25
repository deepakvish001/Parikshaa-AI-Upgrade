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


q = ints(1, 1, 10**4)[0]
names = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) == 3, "each line has a, b and the code")
    a, b, code = int(parts[0]), int(parts[1]), parts[2]
    need(2 <= a <= 36 and 2 <= b <= 36, "a and b lie in 2..36")
    need(1 <= len(code) <= 50 and all(c in names[:a] for c in code), "bad digit")
    need(code == "0" or code[0] != "0", "extra zero in front")
    need(int(code, a) <= 10**15, "value too large")

need(AT == len(DATA), "extra lines at the end")
