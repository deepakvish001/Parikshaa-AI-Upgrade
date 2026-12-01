import sys

# Bug: takes the largest invoices first whenever they still fit. With 6, 5, 5 and T = 10
# it takes 6, then neither 5 fits, and it says NO, but 5 + 5 = 10.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
left = t
for x in sorted(a, reverse=True):
    if x <= left:
        left -= x
print("YES" if left == 0 else "NO")
