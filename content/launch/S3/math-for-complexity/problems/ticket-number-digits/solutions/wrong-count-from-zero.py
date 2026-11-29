import sys

# Bug: the loop stops while n still has 1 digit left, and the count starts at 0,
# so every answer is 1 too small (7 gives 0, 4096 gives 3).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    n = int(data[1 + i])
    digits = 0
    while n >= 10:
        n //= 10
        digits += 1
    out.append(str(digits))
print("\n".join(out))
