import sys

sys.setrecursionlimit(20000)


# Wrong: returns 1 when b == 0 ("the smallest gcd is 1"), but gcd(a, 0) is a.
# Every answer becomes 1, which is right only for pairs with no common factor.
def gcd_of(a, b):
    if b == 0:
        return 1
    return gcd_of(b, a % b)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append(str(gcd_of(int(data[1 + 2 * k]), int(data[2 + 2 * k]))))
print("\n".join(out))
