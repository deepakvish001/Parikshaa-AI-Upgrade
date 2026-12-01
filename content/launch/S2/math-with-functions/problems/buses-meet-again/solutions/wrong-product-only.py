import sys

# Wrong: thinks the buses meet again after a * b minutes. That is a common time,
# but not the first one unless a and b are coprime (4 and 6 meet at 12, not 24).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(a * b))
print("\n".join(out))
