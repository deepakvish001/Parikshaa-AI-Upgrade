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


q = ints(1, 2, 3001)[0]
ints(3, 0, 3600)
names = set()
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 4 and w[0] in ("bill", "pay") and w[1].isdigit() and int(w[1]) <= 10**6, "a bad event")
    need(w[2].isdigit() and 1 <= len(w[2]) <= 10, "a bad phone number")
    need(1 <= len(w[3]) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w[3]) and w[3] not in names, "a bad name, or one used twice")
    names.add(w[3])

need(AT == len(DATA), "extra lines at the end")
