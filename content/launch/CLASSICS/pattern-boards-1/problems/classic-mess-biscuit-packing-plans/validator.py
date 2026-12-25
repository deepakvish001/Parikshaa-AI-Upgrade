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


n = ints(1, 2, 10**9)[0]
small = [d for d in range(1, int(n ** 0.5) + 1) if n % d == 0]
divisors = sorted(set(small + [n // d for d in small]))[1:]
memo = {}
def count(rest, at):
    key = (rest, at)
    if key not in memo:
        total = 0
        for i in range(at, len(divisors)):
            f = divisors[i]
            if f * f > rest:
                break
            if rest % f == 0:
                total += 1 + count(rest // f, i)
        memo[key] = total
    return memo[key]
need(count(n, 0) <= 20000, "n has more than 20000 plans")

need(AT == len(DATA), "extra lines at the end")
