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


import re, sys
sys.setrecursionlimit(10000)
q = ints(1, 1, 500)[0]
number = [0] * 676
parts = {}
asked = 0
def spot(text):
    hit = re.fullmatch("([A-Z])([1-9][0-9]?)", text)
    need(hit is not None and int(hit[2]) <= 26, "bad cell name")
    return (int(hit[2]) - 1) * 26 + ord(hit[1]) - 65
def check():
    memo = {}
    def value(i):
        if i not in parts:
            return number[i]
        if i in memo:
            need(memo[i] is not None, "a formula depends on itself")
            return memo[i]
        memo[i] = None
        total = 0
        for j, t in parts[i].items():
            total += t * value(j)
        need(abs(total) <= 10**12, "a value is too large")
        memo[i] = total
        return total
    for i in parts:
        value(i)
for _ in range(q):
    words = line().split()
    need(len(words) >= 2 and words[0] in ("set", "sum", "get"), "bad command")
    i = spot(words[1])
    if words[0] == "get":
        need(len(words) == 2, "get takes a cell")
        asked += 1
        continue
    if words[0] == "set":
        need(len(words) == 3 and re.fullmatch("-?[0-9]{1,7}", words[2]) is not None, "bad set")
        need(abs(int(words[2])) <= 10**6, "number too large")
        parts.pop(i, None)
        number[i] = int(words[2])
    else:
        need(len(words) >= 4 and words[2] in "12345" and len(words) == 3 + int(words[2]), "bad sum")
        count = {}
        for ref in words[3:]:
            ends = ref.split(":")
            need(len(ends) <= 2, "bad reference")
            a, b = spot(ends[0]), spot(ends[-1])
            need(a // 26 <= b // 26 and a % 26 <= b % 26, "corners in the wrong order")
            for row in range(a // 26, b // 26 + 1):
                for col in range(a % 26, b % 26 + 1):
                    count[row * 26 + col] = count.get(row * 26 + col, 0) + 1
        parts[i] = count
    check()
need(asked >= 1, "no get")

need(AT == len(DATA), "extra lines at the end")
