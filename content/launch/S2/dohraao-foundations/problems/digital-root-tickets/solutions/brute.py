import sys

# Brute force: keep the number as text; while it has more than one digit, replace it by the text of its digit sum.
data = sys.stdin.read().split()
t = int(data[0])
for k in range(t):
    s = data[1 + k]
    while len(s) > 1:
        total = 0
        for ch in s:
            total += int(ch)
        s = str(total)
    print(s)
