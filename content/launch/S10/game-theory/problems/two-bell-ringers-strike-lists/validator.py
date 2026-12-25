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


n = ints(1, 1, 10**5)[0]
for _ in range(2):
    words = line().split()
    need(words and 1 <= int(words[0]) <= 10 and len(words) == int(words[0]) + 1, "a list is a count and then that many numbers")
    values = [int(x) for x in words[1:]]
    need(all(1 <= v <= 1000 for v in values), "a value is 1..1000")
    need(len(set(values)) == len(values), "values are different")

need(AT == len(DATA), "extra lines at the end")
