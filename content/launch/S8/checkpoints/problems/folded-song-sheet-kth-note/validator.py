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


k = ints(1, 1, 10**18)[0]
s = line()
need(1 <= len(s) <= 10**5, "length")
depth = 0
number = ""
previous = ""
for ch in s:
    if ch.isdigit():
        number += ch
    elif ch == "(":
        need(number != "" and 2 <= int(number) <= 10**9, "a repeat count")
        number = ""
        depth += 1
    else:
        need(number == "", "a number without brackets")
        if ch == ")":
            need(depth > 0 and previous != "(", "brackets")
            depth -= 1
        else:
            need("a" <= ch <= "z", "a note")
    previous = ch
need(depth == 0 and number == "", "brackets")

need(AT == len(DATA), "extra lines at the end")
