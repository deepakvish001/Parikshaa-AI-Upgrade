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


w, q = map(int, line().split())
need(1 <= w <= 10**9 and 1 <= q <= 20000, "w or q out of range")
def good(path, pattern):
    need(path.startswith("/"), "a path starts with /")
    words = path[1:].split("/")
    need(1 <= len(words) <= 6, "1 to 6 words")
    for i, x in enumerate(words):
        if pattern and (x == "*" or (x == "**" and i == len(words) - 1)):
            continue
        need(x.isalpha() and x.islower() and len(x) <= 4, "bad word")
last = 0
for _ in range(q):
    part = line().split()
    if part[0] == "ADD":
        need(len(part) == 4, "ADD pattern service limit")
        good(part[1], True)
        need(part[2].isalpha() and part[2].islower() and len(part[2]) <= 4, "bad service")
        need(0 <= int(part[3]) <= 10**9, "bad limit")
    elif part[0] == "DEL":
        need(len(part) == 2, "DEL pattern")
        good(part[1], True)
    else:
        need(part[0] == "CALL" and len(part) == 3, "CALL t path")
        need(last <= int(part[1]) <= 10**9, "times must not decrease")
        last = int(part[1])
        good(part[2], False)

need(AT == len(DATA), "extra lines at the end")
