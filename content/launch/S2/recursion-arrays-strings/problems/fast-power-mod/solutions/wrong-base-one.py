import sys

sys.setrecursionlimit(20000)


# Wrong: the base case returns 1, not 1 % m. For m = 1 every answer must be 0,
# but b^0 with m = 1 comes out as 1.
def fast_pow(b, e, m):
    if e == 0:
        return 1
    half = fast_pow(b, e // 2, m)
    result = half * half % m
    if e % 2 == 1:
        result = result * b % m
    return result


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    b, e, m = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    out.append(str(fast_pow(b % m, e, m)))
print("\n".join(out))
