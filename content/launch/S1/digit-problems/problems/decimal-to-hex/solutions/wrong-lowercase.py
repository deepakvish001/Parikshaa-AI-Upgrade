import sys

data = sys.stdin.read().split()
n = int(data[0])
p = 1
while p * 16 <= n:
    p = p * 16
while p > 0:
    d = n // p
    if d < 10:
        print(d, end="")
    else:
        print(chr(ord("a") + d - 10), end="")   # lowercase: 250 prints fa, not FA
    n = n % p
    p = p // 16
print()
