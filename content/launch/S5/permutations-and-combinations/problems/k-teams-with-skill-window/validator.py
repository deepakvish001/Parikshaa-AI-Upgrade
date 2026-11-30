import sys

sys.setrecursionlimit(10000)


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 4:
    fail("line 1: expected n, k, L and R")
n, k, L, R = map(int, head)
if not 1 <= n <= 40:
    fail(f"n = {n} is outside 1..40")
if not 1 <= k <= min(8, n):
    fail(f"k = {k} is outside 1..min(8, n)")
if not 1 <= L <= R <= 8 * 10 ** 6:
    fail("need 1 <= L <= R <= 8 * 10^6")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} skills, got {len(a)}")
for x in a:
    if str(int(x)) != x or not 1 <= int(x) <= 10 ** 6:
        fail(f"skill {x} is outside 1..10^6")
# Count the calls of the pruned search (the promise in the statement).
a = sorted(map(int, a))
pre = [0]
for x in a:
    pre.append(pre[-1] + x)
LIMIT = 300000
cnt = 0


def go(start, need, total):
    global cnt
    cnt += 1
    if cnt > LIMIT or need == 0 or n - start < need:
        return
    if total + pre[n] - pre[n - need] < L:
        return
    for i in range(start, n - need + 1):
        if total + pre[i + need] - pre[i] > R:
            break
        go(i + 1, need - 1, total + a[i])


go(0, k, 0)
if cnt > LIMIT:
    fail(f"the pruned search makes more than {LIMIT} calls")
