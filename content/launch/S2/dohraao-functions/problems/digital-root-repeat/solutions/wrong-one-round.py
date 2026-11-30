import sys


def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total


# Wrong: adds the digits only once and stops, so 9875 gives 29 instead of 2,
# and the steps are always 1.
def solve(n, out):
    n = digit_sum(n)
    out.append(f"{n} 1")


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    solve(int(data[k]), out)
print("\n".join(out))
