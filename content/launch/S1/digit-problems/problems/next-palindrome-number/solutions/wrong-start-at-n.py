import sys

data = sys.stdin.read().split()
n = int(data[0])
m = n                           # starts at n itself: "greater than or equal", so a palindrome n is printed back
found = False
while not found:
    t = m
    rev = 0
    while t > 0:
        rev = rev * 10 + t % 10
        t = t // 10
    if rev == m:
        found = True
    else:
        m = m + 1
print(m)
