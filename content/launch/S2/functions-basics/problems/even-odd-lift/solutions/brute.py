import sys

# Brute force: the school rule. Look at the last digit of the floor (without its minus sign):
# 0, 2, 4, 6 or 8 means even.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    last = abs(int(data[1 + k])) % 10
    even = last == 0 or last == 2 or last == 4 or last == 6 or last == 8
    out.append("EVEN" if even else "ODD")
print("\n".join(out))
