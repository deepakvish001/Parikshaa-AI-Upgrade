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


n = ints(1, 1, 10**5)[0]
a = ints(n, 1, n)
b = ints(n, 1, n)
need(len(set(a)) == n and len(set(b)) == n, "names must not repeat")
pos = [0] * (n + 1)
for i, x in enumerate(b):
    pos[x] = i
st, done = [], 0
for x in a:
    if st:
        need(pos[x] < pos[st[-1]], "the lists do not match")
    st.append(x)
    while st and done < n and st[-1] == b[done]:
        st.pop()
        done += 1
need(done == n and not st, "the lists do not match")

need(AT == len(DATA), "extra lines at the end")
