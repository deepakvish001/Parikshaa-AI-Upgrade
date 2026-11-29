import sys

sys.setrecursionlimit(20000)

MOD = 998244353


def fast_pow(b, e):
    if e == 0:
        return 1
    half = fast_pow(b, e // 2)
    result = half * half % MOD
    if e % 2 == 1:
        result = result * b % MOD
    return result


# Wrong: counts the depth as the number of halvings until e is 0, which is
# floor(log2 e) + 1 for e >= 1 and 0 for e = 0. It forgets the last frame, the
# base-case call with e = 0, so every depth is one too small.
def depth(e):
    if e == 0:
        return 0
    return 1 + depth(e // 2)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    b = int(data[1 + 2 * k]) % MOD
    e = int(data[2 + 2 * k])
    out.append(f"{fast_pow(b, e)} {depth(e)}")
print("\n".join(out))
