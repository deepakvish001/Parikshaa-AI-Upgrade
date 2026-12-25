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


program = line().strip()
need(1 <= len(program) <= 100000, "bad length")
stack = [0]
counts = []
empty = [True]
number = ""
for ch in program:
    if ch.isdigit():
        need(number != "" or ch != "0", "leading zero")
        number += ch
        need(len(number) <= 10, "count too long")
        continue
    if ch == "(":
        need(number != "" and 2 <= int(number) <= 10**9, "bad repeat count")
        counts.append(int(number))
        stack.append(0)
        empty.append(True)
        number = ""
        continue
    need(number == "", "a number without a bracket")
    if ch == ")":
        need(counts and not empty[-1], "bad bracket or empty body")
        empty.pop()
        inner = stack.pop()
        stack[-1] += inner * counts.pop()
    else:
        need(ch in "FLR", "unknown command")
        stack[-1] += ch == "F"
    empty[-1] = False
    need(stack[-1] <= 10**15, "too many drives")
need(not counts and number == "", "unfinished program")
total = stack[0]
q = ints(1, 1, 10000)[0]
for _ in range(q):
    ints(1, 0, total)

need(AT == len(DATA), "extra lines at the end")
