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


from collections import Counter
from fractions import Fraction


def decided(book, m):
    basis = []
    for r in book:
        r = [Fraction(v) for v in (1,) + r[:-1]]
        for p, q in basis:
            k = r[p]
            r = [a - k * c for a, c in zip(r, q)]
        p = next((i for i, v in enumerate(r) if v != 0), None)
        if p is not None:
            basis.append((p, [v / r[p] for v in r]))
            if len(basis) == m:
                return True
    return False


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    m, d = ints(2, 1, 30000)
    need(d <= 4, "d is at most 4")
    total += m
    book, size, sure = Counter(), 0, False
    for _ in range(m):
        sign, *rest = line().split()
        need(sign in ("+", "-", "?") and len(rest) == d + (sign != "?"), "a call is +, - or ? with its numbers")
        row = tuple(int(v) for v in rest)
        need(all(0 <= v <= 200 for v in row[:d]) and 0 <= row[-1] <= 5000, "a number is out of range")
        if sign == "+":
            book[row] += 1
            size += 1
        elif sign == "-":
            need(book[row] > 0, "only a flat in the book can leave")
            book[row] -= 1
            if book[row] == 0:
                del book[row]
            size -= 1
            sure = False
        elif size >= d + 1 and not sure:
            sure = decided(book, d + 1)
            need(sure, "the flats in the book must decide the line")
need(total <= 30000, "the sum of m is at most 30000")

need(AT == len(DATA), "extra lines at the end")
