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
ints(1, 1, 1000)
names = set()
def whole(s, lo, hi):
    t = s[1:] if s.startswith("-") else s
    return t.isdigit() and lo <= int(s) <= hi and str(int(s)) == s
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 6 and w[0].isalnum() and w[0] not in names, "a new name and 5 more words")
    names.add(w[0])
    need(whole(w[1], 0, 10**6) and whole(w[2], 1, 5000) and whole(w[4], 1, 5000), "a time out of range")
    need(all(r == "bad" or whole(r, -500, 2000) for r in (w[3], w[5])), "a height or bad")

need(AT == len(DATA), "extra lines at the end")
