import sys


# Wrong (too slow): really builds n! and counts the zeros at the end. Python
# ints do not overflow, but for n = 10^18 the loop alone has 10^18 steps.
def trailing_zeros(n):
    f = 1
    for i in range(2, n + 1):
        f *= i
    count = 0
    while f % 10 == 0:
        f //= 10
        count += 1
    return count


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(trailing_zeros(int(data[1 + k]))) for k in range(t)))
