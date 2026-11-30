import sys

# Brute force: a while loop that follows the rule and counts the steps; the frames would be steps + 1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    count = 0
    while n != 1:
        if n % 2 == 0:
            n //= 2
        else:
            n -= 1
        count += 1
    out.append(f"{count} {count + 1}")
print("\n".join(out))
