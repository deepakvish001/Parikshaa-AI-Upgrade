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
t, = ints(1, 1, 2000)
atom = re.compile(r"n:(NaN|-?Infinity|-0|-?(0|[1-9][0-9]*)(\.[0-9]+)?)|b:(0|-?[1-9][0-9]*)|s:[A-Za-z0-9]*|T|F|N|U")
total = 0
for _ in range(2 * t):
    w = line().split(" ")
    total += len(w)
    stack = [1]
    i = 0
    while stack:
        if stack[-1] == 0:
            stack.pop()
            continue
        need(i < len(w), "value is cut short")
        stack[-1] -= 1
        if w[i] == "A":
            need(i + 1 < len(w) and w[i + 1].isdigit(), "bad array")
            stack.append(int(w[i + 1]))
            need(len(stack) <= 21, "too deep")
            i += 2
        else:
            need(atom.fullmatch(w[i]) is not None, "bad word")
            i += 1
    need(i == len(w), "words after the value")
need(total <= 60000, "too many words")

need(AT == len(DATA), "extra lines at the end")
