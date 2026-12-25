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


n, q = ints(2, 1)
need(n <= 1000 and q <= 20000, "n or q is too large")
for _ in range(n):
    name, bed = line().split()
    need(1 <= len(name) <= 10 and name.isalpha() and name.islower() and 1 <= int(bed) <= 100, "bad patient")
people = n
for _ in range(q):
    w = line().split()
    if w[0] == "copy":
        need(len(w) == 2 and 1 <= int(w[1]) <= people, "bad copy")
        people += 1
        continue
    size = {"admit": 4, "write": 5, "read": 4, "pin": 5, "drop": 4, "move": 4}
    need(w[0] in size and len(w) == size[w[0]], "bad command")
    need(w[1] in ("0", "1") and 1 <= int(w[2]) <= people and 0 <= int(w[3]) <= 9999, "bad vault, patient or pin")

need(AT == len(DATA), "extra lines at the end")
