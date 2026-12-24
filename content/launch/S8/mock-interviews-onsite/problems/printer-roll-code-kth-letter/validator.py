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


code = line().strip()
need(1 <= len(code) <= 10**5, "code length")
depth = 0
for i, ch in enumerate(code):
    if ch.isdigit():
        need(ch not in "01" and i + 1 < len(code) and code[i + 1] == "[", "a digit must open a group")
    elif ch == "[":
        need(i > 0 and code[i - 1].isdigit() and i + 1 < len(code) and code[i + 1] != "]", "bad group")
        depth += 1
    elif ch == "]":
        depth -= 1
        need(depth >= 0, "unbalanced")
    else:
        need("a" <= ch <= "z", "bad character")
need(depth == 0, "unbalanced")
ints(1, 1, 10**18)

need(AT == len(DATA), "extra lines at the end")
