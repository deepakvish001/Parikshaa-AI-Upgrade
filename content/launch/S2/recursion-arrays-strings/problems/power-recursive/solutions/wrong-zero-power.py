import sys

sys.setrecursionlimit(20000)

MOD = 1000000007


# Wrong: the base case is "e <= 1: return b". That is right for b^1 = b,
# but it also says b^0 = b, while b^0 is 1.
def pow_mod(b, e):
    if e <= 1:
        return b
    return b * pow_mod(b, e - 1) % MOD


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    b = int(data[1 + 2 * k]) % MOD
    e = int(data[2 + 2 * k])
    out.append(str(pow_mod(b, e)))
print("\n".join(out))
