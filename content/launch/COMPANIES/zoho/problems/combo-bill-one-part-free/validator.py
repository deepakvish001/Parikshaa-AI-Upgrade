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


s = line()
need(1 <= len(s) <= 2 * 10**5, "bad length")
i, n = 0, len(s)
stack = []
total = 0
k = 1
want_item = True
had_k = False
while i < n:
    ch = s[i]
    if ch.isdigit():
        j = i
        while j < n and s[j].isdigit():
            j += 1
        need(want_item and s[i] != "0" and j - i <= 7, "bad number")
        v = int(s[i:j])
        if j < n and s[j] == "*":
            need(not had_k and v <= 99, "bad k")
            k, had_k = v, True
            i = j + 1
            continue
        need(v <= 10**6, "bad price")
        total += k * v
        k, had_k, want_item = 1, False, False
        i = j
        continue
    if ch == "(":
        need(want_item, "bad bracket")
        stack.append((total, k))
        total, k, had_k = 0, 1, False
    elif ch == "+":
        need(not want_item, "bad plus")
        want_item = True
    elif ch == ")":
        need(not want_item and stack, "bad close")
        v = total
        total, m = stack.pop()
        total += m * v
    else:
        need(False, "bad character")
    need(total <= 10**12, "too large")
    i += 1
need(not stack and not want_item, "unfinished")
need(total <= 10**12, "too large")

need(AT == len(DATA), "extra lines at the end")
