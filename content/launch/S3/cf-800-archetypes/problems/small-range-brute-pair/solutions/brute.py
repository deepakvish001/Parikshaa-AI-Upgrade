import sys

# Plainly correct: every pair 1 <= a <= b <= 100, checked against both the area and the
# perimeter. 5050 pairs per test, so small tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    x, p = int(data[pos]), int(data[pos + 1])
    pos += 2
    ans = "-1"
    for a in range(1, 101):
        for b in range(a, 101):
            if a * b == x and 2 * (a + b) == p:
                ans = f"{a} {b}"
    out.append(ans)
print("\n".join(out))
