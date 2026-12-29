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


KINDS = ("placed", "accepted", "cooked", "picked", "delivered", "cancelled")
q = ints(1, 2, 2001)[0]
s = ints(2, 1, 10**5)
need(s[1] <= 10**4, "limit out of range")
last, known = 0, {}
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "status":
        need(len(w) == 2 and w[1].isdigit() and 1 <= int(w[1]) <= 10**6, "status and an order")
        continue
    need(w[0] == "event" and len(w) == 6 and w[4] in KINDS, "event with its words")
    need(all(w[i].isdigit() for i in (1, 2, 3, 5)), "whole numbers")
    need(last <= int(w[1]) <= 10**6 and int(w[5]) <= int(w[1]), "now goes back, or at is after now")
    last = int(w[1])
    need(1 <= int(w[2]) <= 10**6 and 1 <= int(w[3]) <= 10**6, "id or order out of range")
    need(known.setdefault(w[2], w[3:]) == w[3:], "a repeat that differs from the first")

need(AT == len(DATA), "extra lines at the end")
