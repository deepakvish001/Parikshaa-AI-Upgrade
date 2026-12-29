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


q = ints(1, 1, 2000)[0]
made, clock, asked = set(), 0, 0
okay = lambda s: 1 <= len(s) <= 12 and all(c.islower() or c.isdigit() or c in "_-" for c in s) and s.isascii()
for _ in range(q):
    name, *rest = line().split(" ")
    size = {"fixed": 3, "sliding": 3, "bucket": 3, "pause": 2, "use": 1, "set": 2, "clear": 1, "ask": 2, "denied": 1}
    need(name in size and len(rest) == size[name] and okay(rest[0]), "a command and its words")
    if name in ("fixed", "sliding", "bucket", "pause"):
        a = rest[1:]
        need(all(x.isdigit() and 1 <= int(x) <= 1000000 for x in a), "a number out of range")
        need(name == "pause" or int(a[0]) <= 1000, "limit or size")
        made.add(rest[0])
    elif name == "use":
        need(rest[0] in ("a", "b"), "the limiter is a or b")
    elif name == "set":
        need(rest[1] in made, "the rule has not been made")
    elif name == "ask":
        need(rest[1].isdigit() and clock <= int(rest[1]) <= 10**9, "the time goes back or is too large")
        clock = int(rest[1])
    asked += name in ("ask", "clear", "denied")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
