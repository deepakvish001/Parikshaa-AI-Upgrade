import sys

# Brute force: peel off the last digit with % 10 and // 10 until nothing is left.
# The loop runs at least once, so 0 counts as one digit.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    count, total = 0, 0
    while True:
        total += n % 10
        count += 1
        n //= 10
        if n == 0:
            break
    out.append(f"{count} {total}")
print("\n".join(out))
