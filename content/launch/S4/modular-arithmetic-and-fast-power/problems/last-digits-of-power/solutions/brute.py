import sys

# A check against Python's own big integers: pow(a, b, m) is Python's built-in modular power.
# It is not the taught solution (the editorial teaches the loop), but it is a trusted, independent
# answer, and it finishes even for b = 10^18.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    a, b, k = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    out.append(str(pow(a, b, 10 ** k)).rjust(k, "0"))
print("\n".join(out))
