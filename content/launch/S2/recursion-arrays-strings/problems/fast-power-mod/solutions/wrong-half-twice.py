import sys

sys.setrecursionlimit(20000)


# Wrong: calls fast_pow(b, e // 2, m) twice instead of once. The answer is right, but every
# call makes two calls, so the number of calls doubles at every level: between 2e and 4e calls,
# no better than multiplying e times. For e near 10^18 it never finishes.
def fast_pow(b, e, m):
    if e == 0:
        return 1 % m
    result = fast_pow(b, e // 2, m) * fast_pow(b, e // 2, m) % m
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
