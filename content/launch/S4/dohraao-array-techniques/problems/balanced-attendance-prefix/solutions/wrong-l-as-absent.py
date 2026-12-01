import sys

# Mistake: treats a leave day L as an absence. The statement says L counts as neither, so a
# prefix like "PL" (1 P, 0 A) is wrongly called balanced and "L" alone (0 = 0) is missed.
data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
bal = 0
count = 0
for ch in s:
    bal += 1 if ch == "P" else -1
    if bal == 0:
        count += 1
print(count)
