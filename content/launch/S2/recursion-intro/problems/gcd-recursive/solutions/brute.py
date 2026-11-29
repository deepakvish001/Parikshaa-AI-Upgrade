import sys

# Brute force: the school method by prime factors would be slow for 10^18, so the brute
# uses Euclid with a loop (the method this chapter compares with recursion).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    while b != 0:
        a, b = b, a % b
    out.append(str(a))
print("\n".join(out))
