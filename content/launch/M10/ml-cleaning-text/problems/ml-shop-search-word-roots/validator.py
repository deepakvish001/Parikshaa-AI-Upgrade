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


t = ints(1, 1, 60)[0]
total = 0
def good(w, most):
    return 1 <= len(w) <= most and all("a" <= c <= "z" for c in w)
for _ in range(t):
    n, r, q, m = ints(4, 0, 20000)
    need(n >= 1 and r <= 1000 and q <= 100 and 1 <= m <= 10, "n, r, q or m is out of range")
    total += n
    for size, name in ((n, "word"), (r, "table word"), (q, "suffix")):
        seen = set()
        for _ in range(size):
            row = line().split(" ")
            need(len(row) == 2 and good(row[0], 8 if name == "suffix" else 20), "a " + name + " and its partner")
            if name == "word":
                need(row[1].isdigit() and str(int(row[1])) == row[1] and 1 <= int(row[1]) <= 20000, "a group from 1 to 20000")
            elif name == "table word":
                need(good(row[1], 20), "a root of 1 to 20 letters")
            else:
                need(row[1] == "-" or good(row[1], len(row[0]) - 1), "new is shorter than its suffix")
            need(row[0] not in seen, "the same " + name + " twice")
            seen.add(row[0])
total <= 20000 or need(False, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
