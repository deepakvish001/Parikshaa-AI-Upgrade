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


n, k, K, q = ints(4, 1, 100)
need(n <= 20 and k <= 6 and K <= 60, "size out of range")
words = []
for _ in range(k):
    w = line().strip()
    need(1 <= len(w) <= 4 and set(w) <= set("abcdef"[:k]), "bad word")
    words.append(w)
m = ints(1, 0, 2000)[0]
for _ in range(m):
    c, u, v = line().split()
    need(c in "abcdef"[:k] and len(c) == 1 and 1 <= int(u) <= n and 1 <= int(v) <= n, "bad path")
size = [1] * k
for _ in range(K):
    size = [sum(size[ord(c) - 97] for c in w) for w in words]
for _ in range(q):
    L = ints(1, 1, 10**18)[0]
    need(L <= size[0], "L longer than the song")

need(AT == len(DATA), "extra lines at the end")
