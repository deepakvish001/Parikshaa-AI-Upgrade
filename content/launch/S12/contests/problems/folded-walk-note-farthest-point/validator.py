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


import re
note = line()
need(1 <= len(note) <= 10**5, "bad length")
need(re.fullmatch(r"[0-9NSEW()]+", note) is not None, "bad character")
stack, total, count = [], 0, 0
digits = False
for ch in note:
    if "0" <= ch <= "9":
        need(digits or ch != "0", "leading zero")
        digits = True
        count = count * 10 + int(ch)
        need(count <= 10**12, "number too large")
        continue
    k = count or 1
    need(not (digits and ch == ")"), "number before )")
    digits, count = False, 0
    if ch == "(":
        stack.append((total, k))
        total = 0
    elif ch == ")":
        need(stack and total > 0, "unmatched or empty group")
        before, k = stack.pop()
        total = before + k * total
    else:
        total += k
    need(total <= 10**15, "walk too long")
need(not stack and not digits, "note ends badly")

need(AT == len(DATA), "extra lines at the end")
