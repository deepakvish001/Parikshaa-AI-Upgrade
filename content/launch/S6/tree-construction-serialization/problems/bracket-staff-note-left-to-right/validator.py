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
need(1 <= len(s) <= 400000, "length out of range")
need(re.fullmatch(r"(\d+|\(|\))+", s) is not None, "bad characters")
st = []
people = 0
prev = ""
for t in re.findall(r"\d+|\(|\)", s):
    if t == "(":
        need(st and prev != "(" and st[-1] < 2, "bad bracket")
        st[-1] += 1
    elif t == ")":
        if prev == "(":
            need(st[-1] == 1, "an empty pair can only be the left one")
        else:
            st.pop()
            need(len(st) >= 1, "too many closing brackets")
    else:
        need(prev == "(" or prev == "", "a number in a wrong place")
        need(str(int(t)) == t and int(t) <= 10000, "bad badge number")
        st.append(0)
        people += 1
    prev = t
need(len(st) == 1 and people <= 50000 and s.count("(") == s.count(")"), "note is not complete")

need(AT == len(DATA), "extra lines at the end")
