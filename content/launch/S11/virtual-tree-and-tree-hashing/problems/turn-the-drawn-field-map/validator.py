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


t = ints(1, 1, 5000)[0]
total = 0
for _ in range(t):
    n = ints(1, 1, 20000)[0]
    total += n
    need(total <= 20000, "the sum of n is too large")
    for _side in range(2):
        rows = []
        for v in range(1, n + 1):
            row = ints(None, 0)
            need(len(row) == row[0] + 1, "d is followed by d neighbours")
            rest = row[1:]
            need(len(set(rest)) == len(rest) and all(1 <= u <= n and u != v for u in rest), "neighbours are different other junctions")
            rows.append(rest)
        need(sum(len(r) for r in rows) == 2 * (n - 1), "a drawing has n - 1 tracks")
        sets = [set(r) for r in rows]
        need(all(v in sets[u - 1] for v in range(1, n + 1) for u in rows[v - 1]), "a track appears at both ends")
        seen, todo = {1}, [1]
        for v in todo:
            for u in rows[v - 1]:
                if u not in seen:
                    seen.add(u)
                    todo.append(u)
        need(len(seen) == n, "a drawing is connected")

need(AT == len(DATA), "extra lines at the end")
