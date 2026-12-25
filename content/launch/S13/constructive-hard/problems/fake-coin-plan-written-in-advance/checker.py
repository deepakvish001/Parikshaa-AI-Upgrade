import sys


def no(why):
    print(why)
    sys.exit(1)


n, g = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
w = out[0]
if n == 2 and g == 0:
    if out != [-1]:
        no("two coins without a good one can never be told apart, the answer is -1")
    sys.exit(0)
best = 0
while n > 1 and (3 ** best + 2 * g - 1) // 2 < n:
    best += 1
if w == -1:
    no("a plan exists")
if not 0 <= w <= 1000:
    no(f"{w} weighings cannot be right")
at = 1
code = [0] * (n + 1)
for c in range(w):
    if at >= len(out):
        no(f"weighing {c + 1} is missing")
    s = out[at]
    if not 1 <= s <= n or at + 1 + 2 * s > len(out):
        no(f"weighing {c + 1} has a wrong number of coins")
    left, right = out[at + 1:at + 1 + s], out[at + 1 + s:at + 1 + 2 * s]
    at += 1 + 2 * s
    both = left + right
    if min(both) < 1 - g or max(both) > n:
        no(f"weighing {c + 1} uses a coin that does not exist")
    if len(set(both)) != 2 * s:
        no(f"weighing {c + 1} uses a coin twice")
    code = [3 * x for x in code]
    for i in left:
        code[i] += 1
    for i in right:
        code[i] -= 1
if at != len(out):
    no("there is more output than the plan needs")
owner = {}
for i in range(1, n + 1):
    for x in {code[i], -code[i]}:
        if x in owner:
            no(f"coins {owner[x]} and {i} can give the same results")
        owner[x] = i
if w < best:
    no(f"the plan has {w} weighings, fewer than the proven smallest {best}: the reference is wrong")
if w > best:
    no(f"the plan has {w} weighings, but {best} are enough")
