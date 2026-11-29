import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def key_ok(k):
    return 1 <= len(k) <= 8 and all("a" <= c <= "z" for c in k)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
q = int(data[0])
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
p = 1
printing = 0
for i in range(q):
    if p >= len(data):
        fail(f"operation {i + 1} is missing")
    op = data[p]
    if op == "size":
        p += 1
        printing += 1
        continue
    if op not in ("set", "get", "del", "inc"):
        fail(f"operation {i + 1}: unknown {op!r}")
    if p + 1 >= len(data) or not key_ok(data[p + 1]):
        fail(f"operation {i + 1}: bad key")
    p += 2
    if op == "set":
        if p >= len(data) or not data[p].isdigit() or not 1 <= int(data[p]) <= 10**9:
            fail(f"operation {i + 1}: the value must be 1..10^9")
        p += 1
    else:
        printing += 1
if p != len(data):
    fail(f"expected {p} tokens, got {len(data)}")
if printing == 0:
    fail("no operation prints anything")
