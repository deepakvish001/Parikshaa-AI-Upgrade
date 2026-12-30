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


q = ints(1, 2, 2001)[0]
s = ints(2, 1, 1000)
need(s[0] <= 20, "too many servers")
last, versions, readers = 0, {}, {}
sizes = {"stock": 4, "read": 5, "answer": 3, "message": 5}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]] and all(x.isalnum() for x in w), "stock, read, answer or message with its words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "stock":
        need(w[3].isdigit() and int(w[3]) <= 9999, "packets are 0 to 9999")
        versions[w[2]] = versions.get(w[2], 0) + 1
    elif w[0] == "read":
        need(w[2] not in readers and w[4] in versions, "a customer reads once, a seed that has stock")
        need(w[3].isdigit() and 1 <= int(w[3]) <= s[0], "no such server")
        readers[w[2]] = True
    elif w[0] == "answer":
        need(readers.get(w[2]), "an answer to nobody, or a second one")
        readers[w[2]] = False
    else:
        need(w[2].isdigit() and 1 <= int(w[2]) <= s[0], "no such server")
        need(w[4].isdigit() and 1 <= int(w[4]) <= versions.get(w[3], 0), "a message about a version that is not there yet")

need(AT == len(DATA), "extra lines at the end")
