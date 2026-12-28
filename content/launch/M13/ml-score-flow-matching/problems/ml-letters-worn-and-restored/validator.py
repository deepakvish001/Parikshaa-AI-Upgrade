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


r = ints(1, 1, 40)[0]
total = 0
for _ in range(r):
    head = line().split()
    need(len(head) == 4 and head[0] in ("mix", "blank"), "kind K T n")
    kind, K, T, n = head[0], int(head[1]), int(head[2]), int(head[3])
    need(2 <= K <= 12 and 1 <= T <= 60 and n >= 1, "sizes in range")
    total += n
    words = line().split()
    need(all(len(v.partition(".")[2]) <= 4 for v in words), "at most 4 decimals")
    betas = [float(v) for v in words]
    need(len(betas) == T and all(0 <= v <= 1 for v in betas), "T values from 0 to 1")
    for _ in range(n):
        row = line().split()
        need(len(row) == K + 3, "t, clean, worn and K scores")
        t, clean, worn = int(row[0]), int(row[1]), int(row[2])
        need(1 <= t <= T and 0 <= clean < K and 0 <= worn < K, "step and codes in range")
        need(all(-1000 <= float(v) <= 1000 for v in row[3:]), "scores in range")
        hit = any(v > 0 for v in betas[:t])
        sure = any(v == 1 for v in betas[:t])
        if kind == "mix":
            need(worn == clean or hit, "worn comes from clean")
        else:
            need(clean < K - 1, "a clean block holds no blank")
            need((worn == clean and not sure) or (worn == K - 1 and hit), "worn comes from clean")
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")
