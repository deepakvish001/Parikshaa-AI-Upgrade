import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
pos = 1
sum_n = sum_q = 0
for c in range(t):
    if pos + 1 >= len(lines) + 1:
        fail(f"rake {c + 1}: missing lines")
    head = lines[pos].split()
    if len(head) != 3:
        fail(f"rake {c + 1}: expected n q h")
    n, q, h = map(int, head)
    if not 1 <= n <= 2000:
        fail(f"rake {c + 1}: n = {n} is outside 1..2000")
    if not 1 <= q <= 2000:
        fail(f"rake {c + 1}: q = {q} is outside 1..2000")
    if not 1 <= h <= n:
        fail(f"rake {c + 1}: h = {h} is outside 1..n")
    sum_n += n
    sum_q += q
    nxt = [int(x) for x in lines[pos + 1].split()]
    if len(nxt) != n:
        fail(f"rake {c + 1}: expected {n} links")
    nxt = [0] + nxt
    if any(not 0 <= x <= n for x in nxt):
        fail(f"rake {c + 1}: a link is outside 0..n")
    seen = [False] * (n + 1)
    cur, steps = h, 0
    while cur != 0:
        if seen[cur]:
            fail(f"rake {c + 1}: the chain repeats coach {cur}")
        seen[cur] = True
        steps += 1
        cur = nxt[cur]
    if steps != n:
        fail(f"rake {c + 1}: the chain from h has {steps} coaches, not {n}")
    for j in range(q):
        if pos + 2 + j >= len(lines):
            fail(f"rake {c + 1}: missing operation {j + 1}")
        parts = lines[pos + 2 + j].split()
        if len(parts) != 3:
            fail(f"rake {c + 1}, operation {j + 1}: expected l r p")
        l, r, p = map(int, parts)
        if not 1 <= l <= r <= n:
            fail(f"rake {c + 1}, operation {j + 1}: need 1 <= l <= r <= n")
        if not 0 <= p <= n - (r - l + 1):
            fail(f"rake {c + 1}, operation {j + 1}: p = {p} is outside 0..n - (r - l + 1)")
    pos += 2 + q
if pos != len(lines):
    fail(f"extra lines after the last rake")
if sum_n > 2000:
    fail(f"the sum of n is {sum_n} > 2000")
if sum_q > 2000:
    fail(f"the sum of q is {sum_q} > 2000")
