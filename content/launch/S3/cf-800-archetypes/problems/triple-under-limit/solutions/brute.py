import sys

# Plainly correct, with no shortcut: for every triple a <= b <= c <= n, check that it is a
# triangle (each side shorter than the other 2 together) and that none of the 3 angles is
# above 90 degrees (law of cosines: the angle facing side z is at most 90 degrees exactly
# when z^2 <= the sum of the squares of the other 2 sides).
n = int(sys.stdin.read().split()[0])
count = 0
for a in range(1, n + 1):
    for b in range(a, n + 1):
        for c in range(b, n + 1):
            triangle = a + b > c and a + c > b and b + c > a
            angles = c * c <= a * a + b * b and b * b <= a * a + c * c and a * a <= b * b + c * c
            if triangle and angles:
                count += 1
print(count)
