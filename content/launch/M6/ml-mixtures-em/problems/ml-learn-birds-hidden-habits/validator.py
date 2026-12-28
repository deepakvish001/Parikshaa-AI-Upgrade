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


def chances(k):
    row = line().split()
    need(len(row) == k, "a row has the wrong length")
    v = [float(x) for x in row]
    need(all(0 <= x <= 1 for x in v) and abs(sum(v) - 1) < 1e-9, "a row of chances adds up to 1")
    need(all(abs(x * 10000 - round(x * 10000)) < 1e-6 for x in v), "at most 4 decimals")
    return v


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    S, M, k, rounds = ints(4, 1, 200)
    need(S <= 5 and M <= 5 and rounds <= 20, "S, M or rounds is too large")
    a = chances(S)
    b = [chances(S) for _ in range(S)]
    c = [chances(M) for _ in range(S)]
    for _ in range(k):
        song = [int(x) for x in line().split()]
        need(1 <= song[0] <= 2000 and len(song) == song[0] + 1, "a song has the wrong length")
        need(all(-1 <= o < M for o in song[1:]), "a sound is out of range")
        total += song[0] * rounds
        now = [x > 0 for x in a]
        for i, o in enumerate(song[1:]):
            if i:
                now = [any(now[p] and b[p][q] > 0 for p in range(S)) for q in range(S)]
            now = [now[q] and (o < 0 or c[q][o] > 0) for q in range(S)]
        need(any(now), "every song is possible under the first guess")
need(total <= 30000, "the sum of n times rounds is at most 30000")

need(AT == len(DATA), "extra lines at the end")
