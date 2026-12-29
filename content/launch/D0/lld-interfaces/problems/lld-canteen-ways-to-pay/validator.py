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
size = {"cash": 2, "upi": 3, "khata": 2, "coupons": 3, "bill": 2, "left": 1, "taken": 0, "refused": 0}
have, asked = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word], "a command and its words")
    need(all(x.isdigit() and 1 <= int(x) <= 100000 for x in rest[1:]), "a number out of range")
    if word in ("cash", "upi", "khata", "coupons"):
        need(rest[0].isalnum() and rest[0] == rest[0].lower(), "a name")
        need(word != "coupons" or int(rest[1]) <= 100, "count")
        have.add(rest[0])
    else:
        asked += 1
        need(not rest or rest[0] in have, "an unknown name")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
