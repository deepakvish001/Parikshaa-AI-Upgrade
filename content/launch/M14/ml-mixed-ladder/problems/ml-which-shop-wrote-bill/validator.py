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
allowed = set("abcdefghijklmnopqrstuvwxyz-")
for _ in range(t):
    head = line().split()
    need(len(head) == 2, "s and alpha")
    s, alpha = int(head[0]), float(head[1])
    need(1 <= s <= 8 and 0.01 <= alpha <= 100, "s or alpha is out of range")
    for _ in range(s + 1):
        bills = line().split()
        need(len(bills) >= 1, "at least one bill")
        for bill in bills:
            need(len(bill) <= 100000 and set(bill) <= allowed, "small letters and - only")
            total += len(bill)
need(total <= 200000, "at most 200000 symbols in a test")

need(AT == len(DATA), "extra lines at the end")
