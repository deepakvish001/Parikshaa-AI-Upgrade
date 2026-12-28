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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line()
    size, i = 0, 0
    while i < len(row):
        if row[i] == "{":
            j = row.find("}", i)
            need(j > i and row[i + 1:j] != "" and all(c in "0123456789ABCDEF" for c in row[i + 1:j]), "a code point stands in curly brackets")
            c = int(row[i + 1:j], 16)
            need(c in (0xFE0F, 0x200D) or 0x1F300 <= c <= 0x1F64F or 0x1F680 <= c <= 0x1F6FF or 0x1F900 <= c <= 0x1F9FF or 0x2600 <= c <= 0x27BF, "a code point out of the allowed ones")
            need(row[i + 1:j] == "%X" % c, "a code point has no extra zeros")
            i = j
        else:
            need(32 <= ord(row[i]) <= 126 and row[i] not in "<>}", "a character that is not allowed")
        i += 1
        size += 1
    need(1 <= size <= 5000, "a message has 1 to 5000 characters")
    total += size
need(total <= 50000, "all messages together have at most 50000 characters")

need(AT == len(DATA), "extra lines at the end")
