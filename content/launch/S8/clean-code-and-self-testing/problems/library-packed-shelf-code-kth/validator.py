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


code = line()
need(1 <= len(code) <= 10**5, "length")
stack, num, prev = [0], "", ""
for ch in code:
    if ch.isdigit():
        need(num != "" or ch != "0", "leading zero")
        num += ch
        need(int(num) <= 10**9, "number too large")
    elif ch == "(":
        need(num != "", "bracket without a number")
        stack.append(int(num))
        stack.append(0)
        num = ""
    elif ch == ")":
        need(num == "" and len(stack) >= 3, "bad bracket")
        size = stack.pop()
        times = stack.pop()
        need(size > 0, "empty bracket")
        stack[-1] += size * times
        need(stack[-1] <= 10**18, "too long")
    else:
        need(num == "" and "A" <= ch <= "Z", "bad character")
        stack[-1] += 1
need(len(stack) == 1 and num == "" and stack[0] <= 10**18, "bad code")
k = ints(1, 1, 10**18)[0]

need(AT == len(DATA), "extra lines at the end")
