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
for _ in range(t):
    n, k = ints(2, 1, 150)
    need(k <= 10, "k is at most 10")
    total += n * n
    for _ in range(n):
        s = line()
        need(1 <= len(s) <= 300, "a message has 1 to 300 characters")
        need(s == " ".join(s.split()), "single spaces, none at the ends")
        need(all(ch == " " or (ch.isascii() and ch.isalnum()) for ch in s), "only letters, digits and spaces")
need(total <= 40000, "the sum of n * n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
