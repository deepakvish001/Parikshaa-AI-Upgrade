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


def encode(row, rules, b):
    while len(row) > 1:
        best = min(rules.get(p, 10 ** 9) for p in zip(row, row[1:]))
        if best == 10 ** 9:
            break
        made, i = [], 0
        while i < len(row):
            if i + 1 < len(row) and rules.get((row[i], row[i + 1])) == best:
                made.append(b + best)
                i += 2
            else:
                made.append(row[i])
                i += 1
        row = made
    return row


t = ints(1, 1, 60)[0]
total = count = 0
for _ in range(t):
    n, m, base = ints(3, 0, 30000)
    need(n >= 1 and 1 <= base <= 200, "n is at least 1 and base from 1 to 200")
    total += n
    count += m
    need(total <= 30000 and count <= 2000, "the sums of n and m are limited")
    ints(n, 0, base - 1)
    spell, rules = [[i] for i in range(base)], {}
    for r in range(m):
        x, y = ints(2, 0, base + r - 1)
        need((x, y) not in rules, "a pair is in the table twice")
        rules[(x, y)] = r
        spell.append(spell[x] + spell[y])
        need(len(spell[-1]) <= 16, "a spelling is longer than 16")
    for r in range(m):
        need(encode(spell[base + r], rules, base) == [base + r], "rule %d breaks the promise" % r)

need(AT == len(DATA), "extra lines at the end")
