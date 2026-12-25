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


n = ints(1, 1, 40000)[0]
key = [0] + ints(n, -10**6, 10**6)
parent = [0] * (n + 1)
left = [0] * (n + 1)
right = [0] * (n + 1)
for i in range(1, n + 1):
    a, b = ints(2, 0, n)
    need(i == 1 or parent[i] > 0, f"record {i} has no parent")
    for c in (a, b):
        if c:
            need(c > i, "a child has a larger number than its parent")
            need(parent[c] == 0, "two parents")
            parent[c] = i
    left[i], right[i] = a, b
stack, node, last = [], 1, None
while stack or node:
    while node:
        stack.append(node)
        node = left[node]
    node = stack.pop()
    need(last is None or key[node] > last, "not a search tree")
    last = key[node]
    node = right[node]

need(AT == len(DATA), "extra lines at the end")
