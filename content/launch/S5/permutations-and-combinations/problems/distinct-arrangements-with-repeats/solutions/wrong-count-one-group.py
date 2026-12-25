# Wrong: prints the right words but computes the count as n! divided by the factorial of
# the biggest group only, forgetting the other repeated letters.
from math import factorial


def build(a, used, cur, out):
    if len(cur) == len(a):
        out.append("".join(cur))
        return
    for i in range(len(a)):
        if used[i] or (i > 0 and a[i] == a[i - 1] and not used[i - 1]):
            continue
        used[i] = True
        cur.append(a[i])
        build(a, used, cur, out)
        cur.pop()
        used[i] = False


a = sorted(input().strip())
out = []
build(a, [False] * len(a), [], out)
print("\n".join(out))
big = max(a.count(c) for c in a)
r = factorial(len(a)) // factorial(big)
print(r)
