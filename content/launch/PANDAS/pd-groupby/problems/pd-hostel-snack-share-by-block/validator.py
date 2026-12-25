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


t, = ints(1, 1, 200)
total = 0
for _ in range(t):
    n, = ints(1, 1, 3000)
    total += n
    need(total <= 3000, "too many rows")
    for _ in range(n):
        block, student, money = line().split()
        for word in (block, student):
            need(1 <= len(word) <= 8 and word[0].islower() and word.isalnum() and word == word.lower(), "bad word")
        need(0 <= int(money) <= 1000000, "rupees out of range")

need(AT == len(DATA), "extra lines at the end")
