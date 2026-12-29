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


q = ints(1, 1, 2000)[0]
size, deep, photos, asked = {}, {}, set(), 0
KEYS = ("and", "or", "not", "xor")


def word(w):
    need(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) and w not in KEYS, f"{w!r} is not a name")
    return w


def text(words):
    """checks the form; returns the tags and a bound on the depth"""
    need(1 <= len(words) <= 60, "a text of 1 to 60 words")
    count, open_, want = 0, 0, True
    for w in words:
        if want:
            if w == "(":
                open_ += 1
            elif w != "not":
                word(w)
                count, want = count + 1, False
        elif w == ")":
            open_ -= 1
            need(open_ >= 0, "a bracket closes nothing")
        else:
            need(w in ("and", "or"), f"{w!r} cannot stand here")
            want = True
    need(not want and open_ == 0, "the text stops too early")
    return count, sum(w in ("and", "or", "not") for w in words) + 1


for _ in range(q):
    name, *a = line().split(" ")
    if name == "photo":
        need(2 <= len(a) <= 9 and word(a[0]) not in photos, "a new photo with 1 to 8 tags")
        for t in a[1:]:
            word(t)
        photos.add(a[0])
        need(len(photos) <= 40, "too many photos")
    elif name == "read":
        need(len(a) >= 2, "a text")
        size[word(a[0])], deep[a[0]] = text(a[1:])
    elif name == "xor":
        need(len(a) == 3, "xor")
        word(a[1])
        word(a[2])
        size[word(a[0])], deep[a[0]] = 2, 1
    elif name in ("and", "or", "not"):
        need(len(a) == (2 if name == "not" else 3) and all(x in size for x in a[1:]), "known filters")
        n, d = sum(size[x] for x in a[1:]), max(deep[x] for x in a[1:]) + 1
        size[word(a[0])], deep[a[0]] = n, d
        need(n <= 60 and d <= 60, "a filter is too large")
    else:
        need(name in ("find", "show") and len(a) == 1 and a[0] in size, "a known filter")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
