import sys


# Wrong: range(1, exp) runs exp - 1 times, so power(2, h) gives 2^(h-1)
# and every dish with h >= 1 shows half the real count.
def power(base, exp):
    result = 1
    for _ in range(1, exp):
        result *= base
    return result


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s, h = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(s * power(2, h)))
print("\n".join(out))
