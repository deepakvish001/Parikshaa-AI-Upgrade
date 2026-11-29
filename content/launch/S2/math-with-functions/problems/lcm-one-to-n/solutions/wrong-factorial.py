import sys


# Wrong: multiplies 1 * 2 * ... * n. That is n!, a common multiple of all the
# numbers, but not the smallest one (for n = 4 it gives 24, not 12).
def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        ans = ans * i
    return ans


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(lcm_one_to(int(data[1 + k]))) for k in range(t)))
