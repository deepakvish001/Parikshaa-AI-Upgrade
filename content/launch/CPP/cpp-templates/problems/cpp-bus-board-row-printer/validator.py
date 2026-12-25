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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
def word(x):
    need(x.isalpha() and x.islower() and len(x) <= 10, "bad word")
def number(x, lim):
    need(-lim <= int(x) < lim, "number out of range")
def letter(x):
    need(len(x) == 1 and "A" <= x <= "Z", "bad letter")
I = lambda x: number(x, 2**31)
L = lambda x: number(x, 2**63)
forms = {"0": [], "1": [word], "2": [I, word], "3": [word, I, letter], "4": [I, I, I, I], "5": [word, L, letter, word, I]}
for _ in range(q):
    s = line().split()
    need(len(s) >= 2 and s[0] in forms and s[1] in ("comma", "dash", "arrow", "bar", "none"), "bad row")
    need(len(s) == 2 + len(forms[s[0]]), "bad length")
    for f, x in zip(forms[s[0]], s[2:]):
        f(x)

need(AT == len(DATA), "extra lines at the end")
