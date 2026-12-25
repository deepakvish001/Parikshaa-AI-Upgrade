import sys


n = int(sys.stdin.read())
total = 0
while n > 0:
    d = n % 10
    if d == 1:
        sticks = 2
    elif d == 7:
        sticks = 3
    elif d == 4:
        sticks = 4
    elif d == 2 or d == 3 or d == 5:
        sticks = 5
    elif d == 8:
        sticks = 7
    else:
        sticks = 6
    total += sticks  # viz: add
    n //= 10
    if n == 0:
        break
print(total)
