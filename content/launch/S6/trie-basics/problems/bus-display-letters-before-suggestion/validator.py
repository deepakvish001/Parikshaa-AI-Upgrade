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


n = ints(1, 1, 20000)[0]
seen = set()
for _ in range(n):
    part = line().split(" ")
    need(len(part) == 2, "a line is a name and a number")
    w = part[0]
    need(1 <= len(w) <= 12 and w.isalpha() and w.islower() and w.isascii(), "a name is 1 to 12 lowercase letters")
    need(w not in seen, "names are different")
    seen.add(w)
    need(part[1].isdigit() and int(part[1]) <= 10**6, "tickets from 0 to 1000000")

need(AT == len(DATA), "extra lines at the end")
