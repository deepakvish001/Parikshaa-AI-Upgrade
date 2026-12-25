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


s = line()
need(1 <= len(s) <= 10**5, "the formula has 1 to 100000 characters")
import re
tokens = re.findall(r"[A-Z][a-z]{0,2}|[1-9][0-9]*|[()]", s)
need("".join(tokens) == s, "only names, numbers without a leading 0, and brackets")
previous, depth = "(", 0
for t in tokens:
    if t == "(":
        depth += 1
    elif t == ")":
        need(depth > 0 and previous != "(", "a closing bracket without a group, or an empty group")
        depth -= 1
    elif t[0].isdigit():
        need(previous == ")" or previous[0].isupper(), "a number must follow a name or a closing bracket")
    previous = t
need(depth == 0, "a bracket is not closed")
outer, pending, total = [1], 1, {}
for t in reversed(tokens):
    if t[0].isdigit():
        need(len(t) <= 19, "a number is too large")
        pending = int(t)
        continue
    if t == ")":
        outer.append(outer[-1] * pending)
        need(outer[-1] <= 10**18, "a multiplier passes 10^18")
    elif t == "(":
        outer.pop()
    else:
        total[t] = total.get(t, 0) + outer[-1] * pending
        need(total[t] <= 10**18, "a total passes 10^18")
    pending = 1

need(AT == len(DATA), "extra lines at the end")
