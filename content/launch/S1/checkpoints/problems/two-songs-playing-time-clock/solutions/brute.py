import sys
a, b = map(int, sys.stdin.read().split())
m = s = 0
for _ in range(a + b):
    s += 1
    if s == 60:
        m, s = m + 1, 0
print(str(m) + ":" + str(s).rjust(2, "0"))
