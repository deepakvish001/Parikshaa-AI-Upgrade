import sys

# Mistake: only knows 2 cases. An even n splits into n/2 + n/2; anything else gets 1 + (n - 1).
# For an odd n with a factor, like 9, the split 3 + 6 meets at beat 6, sooner than 1 + 8 at beat 8.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n = int(data[1 + c])
    if n % 2 == 0:
        out.append(f"{n // 2} {n // 2} {n // 2}")
    else:
        out.append(f"{n - 1} 1 {n - 1}")
print("\n".join(out))
