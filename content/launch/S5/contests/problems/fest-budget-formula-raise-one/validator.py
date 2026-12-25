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

s = line().strip()
need(1 <= len(s) <= 10**5, "length")
tokens = re.findall(r"\d+|[+*()]", s)
need("".join(tokens) == s, "only digits, + * and brackets")
nums, ops = [], []
want = True


def apply():
    op = ops.pop()
    b = nums.pop()
    a = nums.pop()
    r = a + b if op == "+" else a * b
    need(r <= 10**18, "the value is over 10^18")
    nums.append(r)


for t in tokens:
    if t[0].isdigit():
        need(want and t[0] != "0" and int(t) <= 10**9, "bad number " + t[:20])
        nums.append(int(t))
        want = False
    elif t == "(":
        need(want, "( after a value")
        ops.append(t)
    elif t == ")":
        need(not want, ") with nothing before")
        while ops and ops[-1] != "(":
            apply()
        need(bool(ops), "unmatched )")
        ops.pop()
    else:
        need(not want, "operator with nothing before")
        while ops and ops[-1] != "(" and (ops[-1] == "*" or t == "+"):
            apply()
        ops.append(t)
        want = True
need(not want, "ends with an operator")
while ops:
    need(ops[-1] != "(", "unmatched (")
    apply()

need(AT == len(DATA), "extra lines at the end")
