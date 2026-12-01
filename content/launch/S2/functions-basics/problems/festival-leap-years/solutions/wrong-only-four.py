import sys


# Wrong: checks only "divisible by 4", so a century like 1900 is called a leap year.
def is_leap(y):
    return y % 4 == 0


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    out.append("YES" if is_leap(int(data[k])) else "NO")
print("\n".join(out))
