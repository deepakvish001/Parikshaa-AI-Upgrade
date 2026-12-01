import sys


def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result


# Wrong: remembers 153 = 1^3 + 5^3 + 3^3 and always uses the power 3. It works for
# 3-digit numbers only: 7 gives 343, not 7, and 1634 gives 1 + 216 + 27 + 64 = 308.
def digit_power_sum(n):
    total = 0
    while n > 0:
        total += power(n % 10, 3)
        n //= 10
    return total


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    n = int(data[i])
    out.append("YES" if digit_power_sum(n) == n else "NO")
print("\n".join(out))
