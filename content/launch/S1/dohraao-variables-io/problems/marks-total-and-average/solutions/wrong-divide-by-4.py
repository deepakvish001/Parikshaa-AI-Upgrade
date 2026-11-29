import sys

data = sys.stdin.read().split()
m1, m2, m3, m4, m5 = (int(x) for x in data[:5])
total = m1 + m2 + m3 + m4 + m5
avg = total / 4     # counts 4 subjects instead of 5
print(total)
print(f"{avg:.2f}")
