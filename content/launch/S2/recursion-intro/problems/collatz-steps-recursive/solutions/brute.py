import sys

# Brute force: a while loop that applies the rule and counts.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + q])
    count = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        count += 1
    out.append(str(count))
print("\n".join(out))
