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


text = line()
need(1 <= len(text) <= 300000, "length out of range")
stack = []
number = ""
members = 0
wait = True
for ch in text:
    if ch.isdigit():
        need(wait, "a number in the wrong place")
        number += ch
        continue
    if ch == "(":
        need(wait and number != "" and number[0] != "0", "a committee needs a number k of at least 1")
        stack.append([int(number), 0])
        number = ""
        continue
    if number:
        need(number in ("0", "1"), "a member votes 0 or 1")
        members += 1
        number = ""
        wait = False
    need(not wait and stack, "an item is missing")
    stack[-1][1] += 1
    if ch == ",":
        wait = True
    else:
        need(ch == ")", "a strange character")
        k, items = stack.pop()
        need(1 <= k <= items, "k is larger than the number of items")
if number:
    need(number in ("0", "1"), "a member votes 0 or 1")
    members += 1
need(not stack, "a committee is not closed")
need(1 <= members <= 50000, "the number of members is out of range")

need(AT == len(DATA), "extra lines at the end")
