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


q = ints(1, 2, 2001)[0]
w = line().split(" ")
need(3 <= len(w) <= 22, "two limits and 1 to 20 servers")
need(all(x.isdigit() and 1 <= int(x) <= 10 for x in w[:2]), "a limit out of range")
names = w[2:]
need(len(set(names)) == len(names) and all(a.isalnum() for a in names), "names must differ")
for _ in range(q - 1):
    w = line().split(" ")
    if w != ["pass"]:
        need(len(w) == 2 and w[0] in ("good", "bad") and w[1] in names, "good or bad and a known name, or pass")

need(AT == len(DATA), "extra lines at the end")
